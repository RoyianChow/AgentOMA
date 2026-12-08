import { beforeAll, afterAll, describe, expect, it, vi } from "vitest";
import { hashPassword } from "better-auth/crypto";

import * as schema from "@/lib/db/schema";
import {
  makeTestDb,
  resetOperationalTables,
  type TestDb,
} from "@/lib/db/test/harness";

const ORIGIN = "http://localhost:3000";
const PHARMACY_ID = "00000000-0000-0000-0000-000000000000";
const EMAIL = "auth-flow@example.test";
const PASSWORD = "synthetic-auth-flow-password";

function decodeBase32Secret(encoded: string): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bits = [...encoded.replace(/=+$/, "").toUpperCase()]
    .map((character) => alphabet.indexOf(character).toString(2).padStart(5, "0"))
    .join("");
  return Buffer.from((bits.match(/.{8}/g) ?? [])
    .map((byte) => Number.parseInt(byte, 2))).toString("utf8");
}

let db: TestDb;
let close: () => Promise<void>;
let auth: typeof import("../auth").auth;
let requirePortalUser: typeof import("../auth-guard").requirePortalUser;
let requestHeaders = new Headers();

// Only replace environment/transport wiring. The production auth configuration,
// Better Auth handlers, Drizzle adapter, password hashing, and portal guard run
// against the same disposable Postgres used by the rest of the DB suite.
vi.mock("@/env", () => ({
  env: {
    BETTER_AUTH_URL: "http://localhost:3000",
    BETTER_AUTH_SECRET: "synthetic-auth-flow-secret-for-disposable-tests-only",
    PHARMACY_ID: "00000000-0000-0000-0000-000000000000",
    NODE_ENV: "test",
  },
}));
vi.mock("@/lib/db", () => ({ db, schema }));
vi.mock("next/headers", () => ({
  headers: async () => requestHeaders,
}));

beforeAll(async () => {
  const connection = makeTestDb();
  db = connection.db;
  close = connection.close;
  auth = (await import("../auth")).auth;
  requirePortalUser = (await import("../auth-guard")).requirePortalUser;
});

afterAll(async () => {
  await close();
});

describe("real Better Auth email and two-factor flow", () => {
  it("requires verified two-factor authentication before granting portal access", async () => {
    await resetOperationalTables(db);
    await db.insert(schema.pharmacy).values({
      id: PHARMACY_ID,
      storeName: "Synthetic Auth Test Pharmacy",
      odbFeeTierCode: "regular_8_83",
    });
    const [user] = await db.insert(schema.user).values({
      name: "Synthetic Pharmacist",
      email: EMAIL,
      role: "pharmacist",
      pharmacyId: PHARMACY_ID,
    }).returning();
    await db.insert(schema.account).values({
      userId: user.id,
      accountId: user.id,
      providerId: "credential",
      password: await hashPassword(PASSWORD),
    });

    const cookies = new Map<string, string>();
    async function request(path: string, body?: Record<string, unknown>) {
      requestHeaders = new Headers({
        origin: ORIGIN,
        "content-type": "application/json",
        cookie: [...cookies].map(([name, value]) => `${name}=${value}`).join("; "),
      });
      const response = await auth.handler(new Request(`${ORIGIN}/api/auth${path}`, {
        method: body ? "POST" : "GET",
        headers: requestHeaders,
        ...(body ? { body: JSON.stringify(body) } : {}),
      }));
      for (const header of response.headers.getSetCookie()) {
        const pair = header.split(";", 1)[0];
        const separator = pair.indexOf("=");
        const name = pair.slice(0, separator);
        const value = pair.slice(separator + 1);
        if (!value || /max-age=0(?:;|$)/i.test(header)) cookies.delete(name);
        else cookies.set(name, value);
      }
      requestHeaders.set("cookie", [...cookies]
        .map(([name, value]) => `${name}=${value}`).join("; "));
      return response;
    }

    const signup = await request("/sign-up/email", {
      email: "not-invited@example.test", password: PASSWORD, name: "Uninvited",
    });
    expect(signup.ok).toBe(false);

    const signin = await request("/sign-in/email", {
      email: EMAIL, password: PASSWORD, rememberMe: false,
    });
    expect(signin.status).toBe(200);
    await expect(requirePortalUser()).rejects.toMatchObject({
      reason: "TOTP_ENROLLMENT_REQUIRED",
    });

    const enrollment = await request("/two-factor/enable", {
      password: PASSWORD, method: "totp",
    });
    expect(enrollment.status).toBe(200);
    const setup = await enrollment.json();
    expect(setup.method).toBe("totp");
    expect(setup.backupCodes).toHaveLength(10);
    const secret = new URL(setup.totpURI).searchParams.get("secret");
    expect(secret).toBeTruthy();

    const invalid = await request("/two-factor/verify-totp", { code: "invalid" });
    expect(invalid.ok).toBe(false);
    await expect(requirePortalUser()).rejects.toMatchObject({
      reason: "TOTP_ENROLLMENT_REQUIRED",
    });

    // The URI carries Base32; the library's server-only generator takes the
    // original UTF-8 secret, just as an authenticator decodes the URI first.
    const { code } = await auth.api.generateTOTP({
      body: { secret: decodeBase32Secret(secret!) },
    });
    const verified = await request("/two-factor/verify-totp", { code });
    expect(verified.status).toBe(200);
    await expect(requirePortalUser(["pharmacist"])).resolves.toMatchObject({
      userId: user.id, pharmacyId: PHARMACY_ID, role: "pharmacist",
    });

    expect((await request("/sign-out", {})).status).toBe(200);
    const challenged = await request("/sign-in/email", {
      email: EMAIL, password: PASSWORD, rememberMe: false,
    });
    expect(challenged.status).toBe(200);
    expect(await challenged.json()).toMatchObject({ twoFactorRedirect: true });
    await expect(requirePortalUser()).rejects.toMatchObject({
      reason: "UNAUTHENTICATED",
    });

    // Recovery codes must complete the same mandatory second-factor boundary.
    const recovered = await request("/two-factor/verify-backup-code", {
      code: setup.backupCodes[0],
    });
    expect(recovered.status).toBe(200);
    await expect(requirePortalUser(["pharmacist"])).resolves.toMatchObject({
      userId: user.id, pharmacyId: PHARMACY_ID, role: "pharmacist",
    });
  });
});

import { and, asc, gte, isNull, lte, or } from "drizzle-orm";

import { AILMENT_GROUP_CODES } from "@/config/ailment-group-codes";
import { ALL_AILMENT_IDS, type AilmentId } from "@/config/triage";
import { db } from "@/lib/db";
import { ailmentGroup } from "@/lib/db/schema";

/**
 * Claim limits per intake category, from the seeded reference table as of
 * `onDate` (YYYY-MM-DD). A category with no effective row is left out, so the
 * intake shows no number rather than a wrong one. No PINs, no fees.
 */
export async function getClaimMaximums(
  onDate: string,
): Promise<Partial<Record<AilmentId, number>>> {
  const rows = await db
    .select({ code: ailmentGroup.code, max: ailmentGroup.maxClaimsPer365Days })
    .from(ailmentGroup)
    .where(
      and(
        lte(ailmentGroup.effectiveDate, onDate),
        or(isNull(ailmentGroup.endDate), gte(ailmentGroup.endDate, onDate)),
      ),
    )
    .orderBy(asc(ailmentGroup.effectiveDate));
  // Oldest first, so a later revision replaces an earlier one.
  const byCode = new Map(rows.map((row) => [row.code, row.max]));
  return Object.fromEntries(
    ALL_AILMENT_IDS.flatMap((id) => {
      const max = byCode.get(AILMENT_GROUP_CODES[id]);
      return max === undefined ? [] : [[id, max]];
    }),
  );
}

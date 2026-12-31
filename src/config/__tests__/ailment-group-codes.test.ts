import { describe, expect, it } from "vitest";

import { AILMENT_GROUP_CODES } from "@/config/ailment-group-codes";
import { ALL_AILMENT_IDS } from "@/config/triage";
import { AILMENT_GROUPS } from "@/lib/reference/minor-ailment-reference";

// The patient intake submits these codes and the server looks them up in
// ailment_group, so a mismatch silently breaks every intake handoff.
describe("intake ailment codes", () => {
  it("maps every intake category to exactly one seeded ailment group", () => {
    const sent = ALL_AILMENT_IDS.map((id) => AILMENT_GROUP_CODES[id]).sort();
    const seeded = AILMENT_GROUPS.map((group) => group.code).sort();
    expect(sent).toEqual(seeded);
  });
});

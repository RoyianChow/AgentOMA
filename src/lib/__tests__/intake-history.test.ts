import { describe, expect, it } from "vitest";
import { intakeTrail } from "../intake-history";
import { publicIntakeBoundarySchema } from "../p0-c-boundary-schema";

// A finished intake: two symptom screens, then the history and prescription screens.
const stack = [
  { phase: "triage", nodeId: "first" },
  { phase: "triage", nodeId: "second" },
  { phase: "history", nodeId: "second" },
  { phase: "rx", nodeId: "second" },
];
const answers = ["Answer one", "Answer two"];

describe("intakeTrail", () => {
  it("sends one question and answer per symptom screen", () => {
    expect(intakeTrail(stack, answers, (id) => id)).toEqual([
      { question: "first", answer: "Answer one" },
      { question: "second", answer: "Answer two" },
    ]);
  });

  it("produces a finished intake the server accepts", () => {
    const parsed = publicIntakeBoundarySchema.safeParse({
      ailmentGroupCode: "URINARY_TRACT_INFECTION",
      trail: intakeTrail(stack, answers, () => undefined),
      priorCountSelfReport: 0,
      existingRxSelfReport: "none",
    });
    expect(parsed.success).toBe(true);
  });
});

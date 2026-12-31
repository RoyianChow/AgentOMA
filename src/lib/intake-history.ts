// The patient intake keeps one history entry per screen the patient can go Back
// from. Only symptom ("triage") screens also record an answer, so answers are
// matched to those entries alone.

export type IntakeStep = { phase: string; nodeId: string };

export const recordsAnswer = (step: IntakeStep) => step.phase === "triage";

export function intakeTrail(
  stack: readonly IntakeStep[],
  answers: readonly string[],
  titleOf: (nodeId: string) => string | undefined,
) {
  return stack.filter(recordsAnswer).map((step, i) => ({
    question: titleOf(step.nodeId) ?? "Question",
    answer: answers[i],
  }));
}

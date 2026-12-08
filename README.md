# AgentRx

AgentRx is a Next.js platform for Ontario pharmacies to conduct publicly funded minor-ailment assessments. It deliberately separates a zero-PHI patient kiosk from an authenticated pharmacist portal that handles clinical and billing records.

> This is an authenticated pilot build, not a production-ready clinical service. P0-C migration `0018` remains gated. The current sandbox build and production-invariance checks pass, but their exact candidates still require independent review; Task 04/06 synthetic capabilities have no production authority. Start with the status documents below.

Visitors can explore the workflow safely at `/demo`. The guided tour uses
synthetic, in-memory content only; it does not sign into the portal, write to
the database, derive billing codes, or submit anything to HNS.

## Presenting AgentRx

For conversations at the [FounderFuel Toronto Info Session](https://luma.com/uxx6x273),
start with the pharmacy workflow and use the [guided demo](https://agent-oma.vercel.app/demo).
The existing deployment URL is unchanged by the product rename.

**60-second introduction**

> AgentRx helps Ontario pharmacies organize minor-ailment care, from patient
> intake to pharmacist documentation and follow-up. A patient answers questions
> on their phone without providing identifying information, then hands a short
> code to the pharmacist. The pharmacist stays responsible for the assessment
> and care plan. The workflow connects that record to a claim draft for manual
> entry, a follow-up plan, and a reviewable history. The goal is to reduce the
> administrative work around pharmacy care while keeping professional judgment
> and privacy central. Today this is an authenticated pilot build, with a
> synthetic public demo; it is not a production-ready clinical service. The
> next step is validating the workflow with pharmacists and clearing the
> remaining clinical and operational release gates.

**Three-minute walkthrough — stay in `/demo`**

| Time | Show | Explain |
|---|---|---|
| 0:00–0:20 | Demo introduction | This is a synthetic, read-only example; nothing is saved. |
| 0:20–0:50 | Walk-in self-check | Patient answers become a handoff code without collecting identity. |
| 0:50–1:30 | Pharmacist review | The pharmacist performs the assessment and documents consent, findings, and the care plan. |
| 1:30–2:00 | Claim handoff | A draft supports manual entry into dispensing software; AgentRx does not submit claims or guarantee payment. |
| 2:00–2:25 | Follow-up | A visible plan tracks contact attempts and the documented outcome. |
| 2:25–2:50 | Audit & governance | Corrections preserve history, and records remain reviewable. |
| 2:50–3:00 | Close | Ask which part of the workflow most needs validation with pharmacy teams. |

## Documentation

| Document | Purpose |
|---|---|
| [`docs/README.md`](docs/README.md) | Documentation index and reading order |
| [`docs/PROJECT_OVERVIEW.md`](docs/PROJECT_OVERVIEW.md) | Current architecture, routes, data, and security model |
| [`docs/COMPLETED_WORK.md`](docs/COMPLETED_WORK.md) | What has been implemented and verified |
| [`docs/NEXT_STEPS.md`](docs/NEXT_STEPS.md) | Prioritized work remaining before a pilot or go-live |
| [`docs/tasks/autonomous-pharmacy/CURRENT-IMPLEMENTATION-STATUS.md`](docs/tasks/autonomous-pharmacy/CURRENT-IMPLEMENTATION-STATUS.md) | Verified autonomous-program status and active blockers |
| [`docs/COMPLIANCE.md`](docs/COMPLIANCE.md) | Implementation status mapped to the EO Notice |
| [`docs/OPEN_QUESTIONS.md`](docs/OPEN_QUESTIONS.md) | Regulatory and clinical decisions awaiting human review |
| [`docs/SELF_CHECK.md`](docs/SELF_CHECK.md) | Public `/check` boundaries, implementation map, and production gate |
| [`docs/EXPERIMENTAL_SANDBOX.md`](docs/EXPERIMENTAL_SANDBOX.md) | Synthetic-only experimentation boundary; not a regulatory waiver |
| [`docs/AUTONOMOUS_PHARMACY_ROADMAP.md`](docs/AUTONOMOUS_PHARMACY_ROADMAP.md) | Staged roadmap toward pharmacist-supervised online pharmacy automation |
| [`docs/tasks/autonomous-pharmacy/README.md`](docs/tasks/autonomous-pharmacy/README.md) | Execution index, dependencies, and gates for Tasks 01–14 |
| [`docs/SESSION_HANDOFF.md`](docs/SESSION_HANDOFF.md) | Current live migration state and operator handoff |
| [`docs/RESTORE_DRILL.md`](docs/RESTORE_DRILL.md) | Canadian-region backup/restore drill procedure |
| [`AGENTS.md`](AGENTS.md) | Canonical safety and engineering instructions for AI agents |

The binding regulatory source is the Ministry of Health notice in `docs/regulatory/`. Never derive billing values from this README or from memory.

## Local development

Requirements: Node 22, npm, Docker Desktop for database-backed tests, and a Canadian-region Supabase Postgres project for development/deployment.

```powershell
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

`db:seed` writes reference data only. Local demo fixtures are intentionally
separate under `npm run db:seed:demo` and must never be run against production.

On Windows, if PowerShell blocks `npm.ps1`, run this once and reopen the terminal:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Quality gates:

```powershell
npm run typecheck
npm run test:pure
npm run test
npm run lint
```

Database changes use `npm run db:generate`, SQL review, then `npm run db:migrate`. `db:push` is banned because it bypasses the reviewed migration chain and can destructively alter a PHI database.

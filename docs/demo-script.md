# Synthetic prototype walkthrough

Scope: Stage 3 plus the founder-requested homepage, working-setup reference, compatibility preview, proposed pricing, and security page. Authority: [build.md](../build.md). The founder deferred the real-incident prerequisite on 2026-09-29. Customer understanding and value remain unvalidated. All records, authors, constraints, and evidence identifiers are invented.

## Start locally

Use the commands in [README](../README.md). After a successful production build, `npm run preview` serves http://127.0.0.1:3000/. The direct prototype is http://127.0.0.1:3000/demo/. This is a local address, not a shareable public deployment. No data is uploaded or persisted; refresh resets selections.

## Five-minute walkthrough

1. From the concise homepage, open **Services → Run comparison** at `/services/run-comparison/`. Inspect successful run-042 against failed run-043. Six fields differ: gripper, Git metadata, firmware, policy model, dataset version, and calibration. Grip force remains unknown. This default pair is an illustration, not an automatic baseline suggestion. Change the target to the incomplete or different-procedure record and read the warnings. The configuration-layer explorer is on `/services/configuration-history/`.
2. Open **See what changed** at `/demo/`. Robot 01 opens with run-042 (10 of 10 picks) beside run-043 (4 of 10). These are the starting example records. Read the six recorded changes and the unknown grip force.
3. Open **Test details: run-043** and inspect its saved setup, revision and field provenance. Check who supplied the hardware record and when.
4. Below the comparison, inspect the exact setup revision for the successful test. An engineer can use it as a reference while investigating the drop in picks.
5. Choose run-044 as the comparison test to see why it is a poor baseline. Try Robot 03 to see a robot with no tests. Select **Return to the picking example** to restore the starting comparison.
6. Visit **Compatibility**. Run-043 matches an invented rule. Run-042 is **Not assessed**, not certified compatible; run-045 has **Insufficient information**. Inspect author, revision, hardware/procedure/object scope, and unavailable invented evidence. No real incompatibility or failure cause is established.
7. Visit **Security**. Current behavior, planned customer controls, and absent certifications are separate. The dedicated `/services/pilot/` page presents a USD 1,000 four-week proposal, not a checkout or validated price. No testimonials exist yet. Founder inquiries are on `/contact/`.

## Engineer feedback gate

Ask an engineer to identify a change, an unknown, a comparability limitation, and information needed before recreating the baseline. Record whether they understand this without a long explanation. Keep approved private feedback outside the repository; record only non-sensitive aggregate results in [build progress](build-progress.md). Automated tests do not satisfy this gate.

## Implementation boundaries

Fixtures are validated and recursively frozen at module load. Runs resolve their exact snapshot ID/revision and robot, never the latest revision. Comparison ignores object key order, preserves array order/types, and distinguishes unknown/not-applicable from unchanged. Tests cover invalid metadata, dates, provenance, duplicates and revision links. This public demo is synthetic. A separate development-only workspace implements local imports and append-only corrections; see [local records](local-records.md). The separate private beta now supports authenticated collector ingestion, hosted Supabase persistence, investigations and pilot measurements verified with synthetic records. This public demo remains separate. Real compatibility constraints, production deployment, managed recovery and customer validation remain outstanding. See [launch readiness](launch-readiness.md) for the release checklist and [the public walkthrough](../app/walkthrough/page.tsx) for current supported-input copy.

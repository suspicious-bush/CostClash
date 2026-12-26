# CostClash

A local-first school payment planning tool that detects overlapping payment deadlines and compares permitted alternatives across anonymous household scenarios.

## Run
Node.js 18+ for tests; Python 3 for a static local server. No npm install, API keys, account, database or build step.
```sh
npm test
npm start
```
Open http://localhost:8000. For GitHub Pages, select the main branch and /docs folder as the publication source. This package is not a submitted hackathon entry.

## Workflow
1. Start with the illustrative term or published trip audit. The published schedule is read-only and all dates are locked.
2. For a custom plan, add payments by activity and enter an original date. Unlock only if an earliest/latest window is genuinely permitted. A what-if copy of published dates retains locks.
3. Add anonymous household combinations and cumulative funding milestones. No personal or financial account data is needed.
4. Run the optimiser. Compare the 30- and 7-day pressure peaks and each proposed date. Export JSON, comparison CSV or a plain-text evidence report. Import JSON to recreate a plan; results are deliberately recalculated.
5. Confirm real school policies, notice requirements, supplier dates and participation before implementing any changes.

## Algorithm
A 30-day window contains calendar days t through t+29 inclusive (similarly for 7 days). Money is integer pence; each instalment's amount is immutable. For each household profile the engine sums its selected activities and computes rolling peak via a sorted sliding window. The lexicographic objective is (worst household 30-day peak, worst household 7-day peak, total absolute calendar days shifted). Both peaks for every individual profile must not worsen relative to baseline. Each flexible instalment has an inclusive date range, while locks and cumulative funding deadlines are hard constraints. A deterministic depth-first branch-and-bound considers every allowed date; partial sums and shift are monotonic lower bounds. If a lower bound cannot improve the current best, prune. At 100,000 search nodes, stop and disclose that optimality is unproven. A worker prevents blocking the UI. No change is always a valid fallback for valid input. Constraints are rechecked before output; no amount is reduced, waived or split.

## Data provenance
Published historical example: [Presdales School trips and reminders](https://presdales.herts.sch.uk/trips-and-reminders/). German Christmas trip £580 and Politics New York and Washington trip £1,970. The hypothetical both-trip profile totals £2,550; the worst 30-day window is £730. These are published due dates, **not evidence of real family participation** or flexibility. The synthetic scenario is invented solely to test constrained optimisation; its £335 to £125 result is a model result, not savings or field impact.

[CPAG school financial hardship resource](https://cpag.org.uk/sites/default/files/2023-10/Supporting_families_financial_hardship_schools_resource.pdf) discusses coordinating school costs and notice. [Range High School visits policy](https://www.range.sefton.sch.uk/wp-content/uploads/2025/06/SLT-Educational-Visits-Policy-1.pdf) and [Greenbank policy](https://greenbankhigh.co.uk/wp-content/uploads/2024/08/SLT-Educational-Visits-Policy-1.pdf) discuss checking deadline clashes. Competitor context: payment collection and individual instalment planning exist (EVOLVEpay, FeeBridge, Jettova); differentiation is pre-announcement cross-activity constrained optimisation across illustrative household scenarios, not a claim of global novelty.

## Limitations
No adoption/household impact trial, no actual ability-to-pay estimate, no commercial rates or payment collection. No iPhone Safari device test. Browser local storage is best-effort and may be unavailable or cleared; use exports for durable records. No date movement is school-approved by this app. Inputs limited to 40 payments, 12 profiles and 100 calendar dates per window. Exact optimality is only for the stated discrete model and certified when search completes. No guarantee of a competition prize.

## AI disclosure
OpenAI Codex and ChatGPT provided substantial AI-assisted research, design, implementation and testing. Claude was consulted during earlier project selection; no Claude Code implementation or server-side backend is claimed. The entrant should review and understand all code and accurately disclose assistance, including the tests and synthetic dataset, in accordance with the official competition rules. Do not claim work that was not personally performed.

## Files
`docs/`: static website, engine, worker, built-in data; `tests/`: independently checked engine tests; `TEST-RESULTS.txt`: recorded test output; `VALIDATION.md`: scope and QA evidence.

## Guided demonstration (V2)
Use **Try the interactive example**, then **Improve the payment dates**. The example's hypothetical busiest 30 days change from £335 to £125 (62.7% lower), and the overall £335 cost is unchanged. Use **See a real school schedule** for the observed £730 peak calculated from public dates, with zero date changes because flexibility has not been confirmed. Edit payments and family combinations in the corresponding tabs; export evidence in the last tab.

# Validation and QA — 25 December 2026

## Technical validation
14 automated test cases passed in Node, including 40 seeded independent brute-force oracle cases (each with 125 date combinations), real published-schedule arithmetic, illustrative result, inclusive date boundaries, leap year/DST, locks, milestones, invalid input, per-profile non-worsening, bounded search reporting, reproducibility, conservation, no-change fallback. See TEST-RESULTS.txt.

Browser preview in desktop Chrome verified initial dashboard, worker result (£335 → £125), published audit (£730 → £730), disabled published edits, explicit copy, custom payment edit (£150 → £151), adding household scenario, and rejection of infeasible funding milestone. Visual inspection showed readable desktop layout. A reload persistence check did not confirm retention in the preview environment; export JSON for durable persistence. Import and export controls are implemented but not end-to-end verified on a physical device. Mobile responsive CSS included but no real iPhone/Safari QA. No physical school or household trial.

## Judging assessment (qualitative, no invented scores)
- Creativity: crossing activity schedules and hypothetical household profiles with constrained optimisation is a clear differentiation, though calendars, fee plans and payment platforms exist.
- Functionality: valid editable schedules, protected published audit, result comparisons and evidence exports.
- Technical: bounded deterministic branch-and-bound, independent small-case oracle, constraint validation, web worker; limitations explicit.
- Impact: documented school-cost coordination problem; a real audit demonstrates pressure, synthetic example demonstrates possible model improvement, not proven hardship reduction.
- Presentation: compact dashboard and traceable source-to-output; no script or judging outcome claimed.
Official competition references: https://www.cosmohacks.com/judging.html and https://cosmohacks.devpost.com/rules.

Verdict: YES for a technically validated hackathon prototype; NO for claiming verified real-world impact or guaranteed judging results. Actual school adoption and permitted schedule windows remain unverified.

## V2 UI refinement — 25 December 2026
The application now introduces the actual payment clash first with the busiest 30-day payment lists, a guided example, a real published schedule button, clearer family/payment terminology and a mobile-first stacked result display. A fresh run of all 14 automated test cases passed. Desktop preview verified the illustrative £335 → £125 result and listed each in-window payment; the locked published audit £730 → £730 and disabled editing; explicit what-if copy remains available. Returning to the illustrative example and rerunning produced £125 again. The browser reported transient locator timeouts during testing, but the resulting UI and status were separately inspected and verified. Physical phone testing, persistence and school user/adoption tests remain outstanding.

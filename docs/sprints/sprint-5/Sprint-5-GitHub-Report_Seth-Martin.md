# Git Report - Seth Martin Sprint 5

- Repository URL: https://github.com/JoeBeebz/RateMyFries
- Student: Seth Martin (`SethMart1`)
- Sprint: 5
- Owner-confirmed reporting window: November 4-December 3, 2026, America/Chicago (CST).
- Evidence snapshot: December 3, 2026.

## Merged pull requests

Only PRs merged within the reporting window are counted. GitHub date search uses UTC; November 3 evening CST merges that appear as November 4 UTC belong to Sprint 4 and are excluded. Direct pushes, open PRs, and closed-unmerged PRs receive no credit.

| PR title | PR link | Author | Reviewer | Merge date (CST) | Merged by |
| --- | --- | --- | --- | --- | --- |
| Sprint 5: interactive restaurant map with resilient discovery | [#15](https://github.com/JoeBeebz/RateMyFries/pull/15) | SethMart1 | JoeBeebz - approved | November 24, 2026, 3:37 PM | JoeBeebz |
| Sprint 5: five-quality ratings and aggregate breakdown | [#16](https://github.com/JoeBeebz/RateMyFries/pull/16) | SethMart1 | JoeBeebz - approved | November 24, 2026, 3:37 PM | JoeBeebz |

Merged PR count: **2**. Both entered `main` through teammate-approved PRs.

## Commit activity

| Metric | Count / date range |
| --- | --- |
| Total SethMart1 feature commits in the two merged PRs | **6** (4 map + 2 ratings) |
| First feature commit | November 23, 2026, 7:43 PM CST |
| Last feature commit | November 23, 2026, 8:05 PM CST |
| Feature commit date range | November 23, 2026-November 23, 2026 (CST) |
| Merge commits added by JoeBeebz | 2 |
| Total commits introduced to main by these merged PRs | **8**, including the 2 merge commits |
| Main integration activity range | November 23-November 24, 2026 (CST) |

These totals describe delivered work as of the evidence snapshot. The later documentation commit that publishes this report and unmerged branch activity are excluded.

| Commit | Time on November 23 (CST) | Change | PR |
| --- | --- | --- | --- |
| `c7c6e41` | 7:43 PM | Add interactive restaurant explorer | #15 |
| `464fb5f` | 7:48 PM | Add five-quality ratings and safe taste migration | #16 |
| `b2fefb7` | 7:49 PM | Preserve deployed discovery and location safeguards | #15 |
| `2edcc02` | 7:58 PM | Use supported accessible marker click events | #15 |
| `cddeec4` | 8:01 PM | Authorize Google popup styles with response nonce | #15 |
| `e9d41ee` | 8:05 PM | Isolate rating styles for independent review | #16 |

Commit evidence: [PR #15 commits](https://github.com/JoeBeebz/RateMyFries/pull/15/commits), [PR #16 commits](https://github.com/JoeBeebz/RateMyFries/pull/16/commits).

## Delivered behavior and validation evidence

The map synchronizes restaurant markers, filtered fry details, prices, and links, while preserving missing-coordinate and provider-failure fallbacks. Ratings add crispiness, seasoning, freshness, taste, and value with per-quality sample counts; overall stars remain independent and the additive migration preserves legacy reviews.

The merged PR descriptions record a combined preview with **84 Python tests and 12 JavaScript checks**, plus Edge checks of live map tiles, markers, five quality controls, and a 390-pixel layout. These are historical PR-recorded validations, not newly executed tests for this report. Both PR pages show **0 CI checks**; local test counts must not be represented as Jenkins builds.

## Reproduction

Start with GitHub search: `is:pr is:merged author:SethMart1 merged:2026-11-04..2026-12-04`. Inspect exact merge timestamps and retain only November 4 00:00 through December 3 23:59:59 CST. This avoids crediting Sprint 4 merges whose UTC calendar date is November 4.

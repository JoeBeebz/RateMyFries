# Jira Report - Seth Martin Sprint 5

- Jira project: [Crispy Team (FRY)](https://ratemyfries.atlassian.net/jira/software/projects/FRY/boards/1)
- Submission sprint: **Sprint 5**
- Owner-confirmed reporting window: **November 4-December 3, 2026, America/Chicago (CST)**
- Student: Seth Martin
- Evidence snapshot: December 3, 2026.

## Recorded scope and limits

Jira does **not** contain a Sprint 5 container or start-of-sprint commitment snapshot. It still records active FRY Sprint 3 (October 20-November 3) and an empty, unstarted FRY Sprint 1. The `sprint-5` label query returns exactly **one story**, FRY-60, assigned to `sethdmartin1000`, In Review, unestimated, and in the backlog with an empty Sprint field. This report distinguishes that verified Sprint 5 labeled scope from older sprint work. Unknown baseline values are marked Not recorded rather than fabricated as zero.

## Sprint Commitment vs Delivery

| Metric | Count |
| --- | --- |
| Issues committed at sprint start | Not recorded - no Sprint 5 sprint or start snapshot |
| Issues completed | **0** of the 1 Sprint 5 labeled Jira issue is Done |
| Issues not completed | **1** - FRY-60, In Review |
| Issues added mid-sprint | **1** Sprint 5 labeled story created during the reporting window (December 1); formal sprint-add events unavailable |

The mid-window creation count describes observed work intake, not a Jira sprint membership change. No formal commitment-versus-delivery percentage can be calculated from this scope.

## Issue Breakdown by Type

| Type | To Do | In Progress | Done | In Review | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Story | 0 | 0 | 0 | 1 | 1 |
| Task | 0 | 0 | 0 | 0 | 0 |
| Bug | 0 | 0 | 0 | 0 | 0 |

An In Review column is included so the existing workflow state is not misclassified as Done or In Progress.

## Per-Student Work Allocation

| Student | Issues Assigned | Issues Completed |
| --- | ---: | ---: |
| Seth Martin (`sethdmartin1000`) | 1 | 0 |
| Joe (`JoeBeebz` on GitHub) | 0 verified in the Sprint 5 labeled Jira scope | 0 verified in this scope |

Jira assignment totals do not measure GitHub review work. JoeBeebz approved the two merged Sprint 5 feature PRs, documented in the separate Git report.

## Estimation & Accuracy

| Metric | Value |
| --- | --- |
| Total story points committed | Not recorded - no Sprint 5 commitment baseline |
| Total story points completed | 0 recorded; no completed Sprint 5 labeled Jira issue |
| Completion % | N/A - no recorded committed-point denominator |

FRY-60 has no story point estimate. An unestimated story is not evidence of a zero-point estimate.

## Workflow Discipline

- [ ] Issues moved through workflow states (To Do -> In Progress -> Done). A complete Sprint 5 sequence through Done is not verified; FRY-60 is In Review.
- [ ] Issues closed only after acceptance criteria met. No closed Sprint 5 labeled Jira issue is available to verify this.
- [ ] Sprint completed/closed in Jira. No Sprint 5 sprint exists; FRY Sprint 3 still offers Complete sprint.

## Work item evidence

| Issue | Type | Assignee | State | Estimate | Created (CST) |
| --- | --- | --- | --- | --- | --- |
| [FRY-60: Sprint 5: automatically load map and focus selected restaurant](https://ratemyfries.atlassian.net/browse/FRY-60) | Story | sethdmartin1000 | In Review / unresolved | Not set | December 1, 2026, 4:42 PM |

FRY-60 requires automatic map loading, focusing the selected restaurant, switching selection, restoring markers when selection is dismissed, useful missing-coordinate behavior, regression tests, and a backed-up review deployment. Its GitHub-linked refinement remains unmerged at this snapshot, so it is not credited as completed.

The initial map and five-quality rating features are delivered by merged GitHub PRs [#15](https://github.com/JoeBeebz/RateMyFries/pull/15) and [#16](https://github.com/JoeBeebz/RateMyFries/pull/16). Their descriptions explicitly state that no Jira changes were made for those original features; GitHub delivery must not be counted as nonexistent Jira Done records.

## Blockers & Scope Changes

- Tracking blocker: no Sprint 5 container, commitment snapshot, or estimates exists in Jira, preventing an auditable sprint commitment and velocity calculation.
- Scope expansion: the December 1 FRY-60 refinement adds automatic loading and single-restaurant map focus after the initial map/rating delivery.
- Spillover: FRY-60 remains In Review and its associated PR is unmerged. Review/merge and acceptance confirmation remain necessary before marking it Done.
- Existing FRY Sprint 3 still has FRY-46 In Progress and FRY-56 In Review. These older issues are not included in the Sprint 5 labeled totals.

## Jira Evidence Links (no screenshots)

- [Sprint 5 labeled issue query](https://ratemyfries.atlassian.net/issues/?jql=labels%20%3D%20%22sprint-5%22): the observed Sprint 5 reporting scope (1 story).
- [Backlog](https://ratemyfries.atlassian.net/jira/software/projects/FRY/boards/1/backlog): confirms FRY-60 has no sprint assignment and that Sprint 5 is absent.
- [Board](https://ratemyfries.atlassian.net/jira/software/projects/FRY/boards/1): current board. A board filtered to a Sprint 5 ID is unavailable because that sprint does not exist.
- [Sprint burndown/report](https://ratemyfries.atlassian.net/jira/software/projects/FRY/boards/1/reports/burndown?source=overview): currently FRY Sprint 3, October 20-November 3; supplied to document the recorded state, **not** represented as a Sprint 5 report.

A native Sprint 5 report link and sprint-filtered board require an actual Jira Sprint 5 container. No historical dates, estimates, assignments, or completed states were changed to manufacture reporting evidence.

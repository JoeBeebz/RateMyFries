# Static Code Report - Seth/Joe Sprint 5

- Team: Seth Martin / Joe
- Repository: https://github.com/JoeBeebz/RateMyFries
- Reporting window: November 4-December 3, 2026, America/Chicago (CST).
- Evidence snapshot: December 3, 2026.
- Requested scan target: merged main at `966a33e529977d7a7a832172861ccb3e712f01b6`.

**Status: evidence review complete; current automated scan submission is incomplete.** No Sprint 5 SonarQube analysis, Trivy results, or Jenkins build artifacts could be verified from the accessible repository and open Jira/Edge pages. Missing metrics below mean **not measured**, not zero and not Pass. This document is an evidence/status report, not a tool-generated scan export.

## 1. Tools Used / Execution Status

| Item | Verified information |
| --- | --- |
| Project languages | Python, HTML, JavaScript; supporting SQL, PowerShell, and shell scripts |
| SonarQube version/edition for Sprint 5 | Unavailable - no current analysis metadata or server provided |
| Trivy scan type for Sprint 5 | Not executed/verified; filesystem, dependencies, secrets, and infrastructure configuration are the intended scope |
| Scan execution location | No verified Sprint 5 local or CI scan |
| Jenkins version/job/build | Unavailable - no Jenkins URL, job, console log, build number, or archived scan output identified |

Local preparation was attempted during report creation. The Docker API initially could not connect because its Linux engine pipe was absent, and a Git clone failed because the execution environment could not resolve github.com. A current scan was not completed. The November 3 reports are outside this reporting window and cannot be renamed as Sprint 5 evidence.

## 2. Required Metrics

### SonarQube

| Metric | Sprint 5 result |
| --- | --- |
| Bugs | Not measured / current analysis unavailable |
| Vulnerabilities | Not measured / current analysis unavailable |
| Code Smells | Not measured / current analysis unavailable |
| Security Hotspots | Not measured / current analysis unavailable |
| Quality Gate (Pass/Fail) | Unknown - no current gate evaluation |

### Trivy

| Severity | Sprint 5 count |
| --- | --- |
| CRITICAL | Not measured |
| HIGH | Not measured |
| MEDIUM | Not measured |
| LOW | Not measured |

No zero-finding or successful-scan conclusion is supported.

## 3. Scope

The requested current target is merged main after the interactive map and five-quality rating PRs: Python application/database migration code, HTML templates, JavaScript/CSS assets, dependencies, and repository infrastructure/tooling. **No actual Sprint 5 scan scope, scanner exclusions, source manifest, or scan timestamp can be attested without a successful run.** Live services, user databases, private credentials, and unrelated systems are not scan targets for this report.

## 4. Trend

The [Sprint 4 static-analysis evidence](https://github.com/JoeBeebz/RateMyFries/tree/main/docs/sprints/sprint-4/static-analysis) records a November 3 analysis-only combination of deployed runtime and pending catalogue/EC2 tooling, rather than merged main. Its preserved historical findings are:

| Metric | Previous sprint / November 3 evidence | Sprint 5 |
| --- | --- | --- |
| SonarQube bugs | 0 | Unavailable |
| SonarQube vulnerabilities | 1 BLOCKER | Unavailable |
| SonarQube code smells | 0 | Unavailable |
| SonarQube security hotspots | 0 | Unavailable |
| SonarQube coverage | 66.1% | Unavailable |
| SonarQube quality gate | OK, but zero gate conditions evaluated | Unavailable |
| Trivy dependency vulnerabilities | 0 | Unavailable |
| Trivy configuration findings | 3: 1 CRITICAL, 1 MEDIUM, 1 LOW | Unavailable |
| Trivy secrets | 0 | Unavailable |

The prior gate is not proof of a clean scan: its vulnerability remained open. No improvement, regression, or resolution can be claimed until a current scan of a documented scope is available. Infrastructure and dependency categories must remain separate when comparing severity totals.

## 5. Jenkins Static Code Review Report

| Evidence item | Observed status |
| --- | --- |
| Jenkins job URL / build number | Not available |
| Build timestamp / source SHA | Not available |
| SonarQube stage and quality gate | Not verified |
| Trivy stage and exit status | Not verified |
| Archived tool-generated PDFs/raw reports | No Sprint 5 artifact verified |
| Jenkins build result | Unknown; no Success/Failure claim |
| GitHub checks on the two merged feature PRs | 0 checks on each PR |

The [map PR](https://github.com/JoeBeebz/RateMyFries/pull/15) and [rating PR](https://github.com/JoeBeebz/RateMyFries/pull/16) describe a combined preview that passed **84 Python tests and 12 JavaScript checks** and received JoeBeebz approval. These are historical PR-recorded validation results; they are not evidence that Jenkins executed a pipeline or that SonarQube/Trivy passed. Zero GitHub checks does not prove that a separate Jenkins instance does not exist; it means no such execution is established by these PRs.

To complete the Jenkins evidence, retain the job/build link, exact checked-out commit, tool versions, console log with scan exit codes, gate result, and archived outputs. A new or rerun pipeline must be labeled with its actual execution date, not backdated into the sprint.

## 6. Reflection

The most problematic area in the previous verified scan was infrastructure and operational configuration, including wildcard permissions and other security configuration findings. The next scan should evaluate the exact merged revision, preserve category-specific results, and use meaningful quality gate conditions so an empty gate cannot appear to validate unresolved findings. A repeatable Jenkins job should archive raw SonarQube/Trivy evidence and PDFs for each sprint.

## Required Statement and Submission Gap

The assignment requires: **"This static analysis was generated using automated tools during this sprint."**

**Not attested for Sprint 5:** no current automated scan output has been verified, so the sentence above is quoted as a requirement rather than asserted as a fact. The required SonarQube and Trivy PDFs generated from current tool output are still outstanding; converting this status note to PDF would not satisfy that requirement. The Jenkins build URL/results are also outstanding. Historical Sprint 4 PDFs remain preserved in their original folder and have not been substituted for current results.

# RepoGuard Detection Matrix & Evaluation Guide

This matrix summarizes all ground-truth findings in [expected-findings.json](expected-findings.json) and maps each security category to expected RepoGuard analyzers, severity coverage, clean false-positive baselines, and GitHub API vs static scanning boundaries.

## Summary by Category & Severity

| Category | Total Findings | Critical | High | Medium | Low | Primary Scanners |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Application Security | 35 | 14 | 16 | 5 | 0 | Semgrep, CodeQL, Bandit, Gosec, SpotBugs, Custom SAST |
| Secrets & Credentials | 8 | 3 | 4 | 1 | 0 | Gitleaks, TruffleHog, Custom Secret Scanner |
| Malicious & Suspicious Code | 25 | 0 | 15 | 10 | 0 | Semgrep, YARA, Bandit, ShellCheck, Custom Heuristic |
| Dependency Vulnerabilities | 19 | 5 | 10 | 3 | 1 | OSV-Scanner, Trivy, npm audit, govulncheck, Custom Supply-Chain |
| Infrastructure & Configuration | 24 | 7 | 12 | 5 | 0 | Checkov, Trivy, Hadolint, Kubescape, Semgrep, Bandit |
| GitHub Repository Security | 12 | 2 | 4 | 5 | 1 | Semgrep, Actionlint, Scorecard, GitHub API Auditor |
| Code Quality & Anti-Patterns | 10 | 0 | 3 | 6 | 1 | Semgrep, Bandit, Gosec, SpotBugs, CodeQL |
| **Total** | **133** | **31** | **64** | **35** | **3** | *(130 static_analysis + 3 github_api)* |

*(Note: Run `python test-fixtures/validate_lab.py` or PowerShell validation to verify live counts after any edits.)*

---

## Clean Baselines (False-Positive Evaluation)

RepoGuard should report **0 vulnerabilities** across the following intentionally clean files:

| File | Language / Type | Purpose |
| :--- | :--- | :--- |
| `vulnerable-app/src/clean-baseline/safeUserRepository.ts` | TypeScript | Parameterized SQL queries, strict validation, safe error handling |
| `vulnerable-app/src/clean-baseline/safeAuthUtils.py` | Python | `secrets.token_urlsafe`, `scrypt`, `hmac.compare_digest`, `yaml.safe_load`, parameterized SQLite |
| `vulnerable-app/src/clean-baseline/safeFileService.js` | JavaScript | Canonical `path.resolve` prefix check, `os.tmpdir()` + `fs.mkdtempSync` |
| `vulnerable-app/src/clean-baseline/SafeOrderController.java` | Java | `PreparedStatement`, hardened `DocumentBuilderFactory`, `AES/GCM/NoPadding`, `SecureRandom` |
| `vulnerable-app/src/clean-baseline/SafeOrderController.java` | Java | `PreparedStatement`, hardened `DocumentBuilderFactory`, `AES/GCM/NoPadding`, `SecureRandom` |
| `secrets-examples/credentials-examples/clean-config.example.json` | JSON | Environment variable placeholders (`${DATABASE_URL}`, `${JWT_SECRET}`) |
| `vulnerable-dependencies/clean-package.json` | npm Manifest | Current pinned package versions without known CVEs or unsafe hooks |
| `infrastructure/docker/Dockerfile.clean` | Dockerfile | Pinned version tag, non-root `USER node`, minimal exposed port |
| `infrastructure/kubernetes/clean-deployment.yaml` | Kubernetes | Non-root, `readOnlyRootFilesystem`, dropped capabilities, `secretKeyRef` |
| `infrastructure/terraform/clean-aws.tf` | Terraform | Private S3 with public access block, SSE-KMS, rotation enabled, encrypted EBS |
| `infrastructure/kubernetes/clean-deployment.yaml` | Kubernetes | Non-root, `readOnlyRootFilesystem`, dropped capabilities, `secretKeyRef` |
| `infrastructure/terraform/clean-aws.tf` | Terraform | Private S3 with public access block, SSE-KMS, rotation enabled, encrypted EBS |
| `test-fixtures/check-env.sh` | POSIX Shell | Harmless read-only echo script |

---

## Static Analysis vs GitHub API Detection Scope

| Finding ID | Check | Detection Scope | Why |
| :--- | :--- | :--- | :--- |
| `RG-GH-001` – `RG-GH-006` | Workflow permissions, hardcoded token, unpinned actions, `pull_request_target` checkout, script injection | `static_analysis` | Present directly inside `.github/workflows/*.yml` and `github-security/workflows/*.yml`. |
| `RG-GH-009` | Missing active `CODEOWNERS` at `/`, `.github/`, or `docs/` | `static_analysis` | Verifiable from repository file paths alone. |
| `RG-GH-007` | Missing branch protection on `main` | `github_api` | Stored in GitHub repository settings, not in Git files. |
| `RG-GH-008` | Insufficient PR review requirements | `github_api` | Requires querying GitHub branch protection API. |
| `RG-GH-010` | Secret scanning / Push Protection / Dependabot alerts status | `github_api` | Requires querying GitHub `security_and_analysis` repository metadata. |

---

## Known Limitations

1. **GitHub API findings (`RG-GH-007`, `RG-GH-008`, `RG-GH-010`)** will not trigger on local-only directory scans unless RepoGuard connects to the GitHub API for `mohitSmartzminds/testing`.
2. **Git-history secret scanning (`gitleaks detect`)** requires fixtures to be committed locally before scanning; uncommitted working-tree files require `--no-git` mode.
3. **Transitive dependency resolution** in `vulnerable-dependencies/` intentionally has no `node_modules/` installed; lockfile-only scanners will inspect direct manifest entries unless a lockfile is generated in an isolated container.

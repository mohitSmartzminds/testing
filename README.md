# repoguard-infected-lab

An intentionally vulnerable, multi-language security testing repository created to evaluate **RepoGuard** across static application security testing (SAST), secret detection, software composition analysis (SCA), suspicious-code heuristics, infrastructure-as-code (IaC) auditing, GitHub repository security checks, and false-positive resistance.

> [!CAUTION]
> **Controlled Testing Environment — Do Not Deploy or Install**
> - All vulnerabilities, misconfigurations, and suspicious patterns are intentional and strictly non-functional.
> - All credentials, tokens, and private keys are fabricated, non-functional test strings.
> - **Never** run `npm install`, `pip install`, `terraform apply`, or execute the intentionally vulnerable application or dependency lifecycle scripts outside an isolated sandbox.

## Repository Structure

```text
repoguard-infected-lab/
├── README.md
├── SECURITY.md
├── LICENSE
├── package.json
├── .gitignore
├── .github/workflows/                # Safe static workflow fixture (if: false)
├── vulnerable-app/
│   ├── src/
│   │   ├── api/                      # XSS, CSRF, cmd injection, Go/Java/PHP, SSTI, GraphQL, ReDoS
│   │   ├── authentication/           # Weak hashing, JWT fallback/alg:none, session cookies
│   │   ├── authorization/            # IDOR, missing authz middleware, race condition
│   │   ├── clean-baseline/           # Clean TS, Python, JS, and Java files (false-positive checks)
│   │   ├── database/                 # SQL injection (TS & Python), stack trace exposure
│   │   ├── file-handling/            # Path traversal, unsafe upload, XXE, deserialization
│   │   └── network/                  # SSRF, open redirect, insecure CORS, TLS bypass
│   └── tests/                        # Non-executed contract fixtures
├── secrets-examples/
│   ├── config/                       # Fake DB strings, OAuth/JWT keys, INI credentials
│   ├── environment/                  # Synthetic .env secrets (AWS, GitHub, GitLab, Redis)
│   └── credentials-examples/         # Synthetic PEM, cloud/CI YAML, comment secrets, clean config
├── suspicious-code/
│   ├── javascript/                   # Obfuscation, eval, mock postinstall, child_process, timers
│   ├── python/                       # Base64+exec, ROT13, guarded shell=True, mock telemetry
│   └── shell/                        # Safe-guarded shell & PowerShell static indicators
├── vulnerable-dependencies/          # npm (+lockfile), PyPI, Go (go.mod), Maven (pom.xml) + clean
├── infrastructure/
│   ├── docker/                       # Vulnerable/clean Dockerfiles & insecure Compose
│   ├── kubernetes/                   # Privileged pod, RBAC wildcard, clean pod baseline
│   ├── nginx/                        # Missing security headers, weak TLS, autoindex
│   └── terraform/                    # Public S3, wildcard IAM, KMS/EBS/CloudTrail & clean baseline
├── github-security/
│   ├── workflows/                    # Unsafe release & issue script-injection workflows
│   ├── CODEOWNERS                    # Misplaced CODEOWNERS fixture
│   └── configuration-examples/       # GitHub API vs static audit checklist
├── security-misconfigurations/       # Debug mode, Helmet disabled, weak permissions
├── test-fixtures/                    # Ground-truth validation script & benign scripts
└── expected-findings/
    ├── expected-findings.json        # Machine-readable ground truth
    └── detection-matrix.md           # Category-to-scanner detection matrix
```

## Validation (Read-Only)

Run the included Python validator without installing any project dependencies:

```powershell
python test-fixtures/validate_lab.py
```

## Pushing to GitHub

1. Verify you are inside the `testing` repository root and review staged files:
   ```powershell
   git status
   ```
2. Commit all fixtures locally (required for Git-history scanners such as `gitleaks`):
   ```powershell
   git add .
   git commit -m "Add repoguard-infected-lab security testing fixtures"
   ```
3. Push to GitHub:
   ```powershell
   git push -u origin main
   ```
   > **Note on GitHub Push Protection:** Because `secrets-examples/` contains synthetic tokens matching vendor regexes (e.g., AWS/GitHub formats), GitHub Push Protection may prompt you to allow the test secrets via the push-protection URL printed by Git. Every value is strictly fabricated and non-functional.

## Scanning with RepoGuard

1. **Local / CLI Scan:** Point RepoGuard at the local repository root after committing so both working-tree and Git-history rules run.
2. **GitHub Repository Scan:** Connect RepoGuard to `mohitSmartzminds/testing` with repository read permissions so it can evaluate both static files and GitHub API posture (branch protection, `CODEOWNERS`, secret scanning, and workflow permissions).
3. **Evaluation:** Compare RepoGuard's output against [expected-findings/expected-findings.json](expected-findings/expected-findings.json) and verify zero findings are reported on the `clean-baseline/` and `*.clean` files.

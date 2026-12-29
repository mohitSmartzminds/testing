# Security Policy

## Controlled Vulnerability Lab Notice

`repoguard-infected-lab` is an **intentionally vulnerable security testing repository** designed exclusively to benchmark **RepoGuard** static analysis, secret detection, dependency scanning, infrastructure auditing, and repository posture checks.

- **Do not deploy** any code, container, or Terraform/Kubernetes manifest from this repository into any environment.
- **Do not install** dependencies listed in `vulnerable-dependencies/`.
- **All credentials are synthetic**: Every API key, token, password, and private key in this repository is fabricated and non-functional.

## Reporting Unexpected Issues

If you discover an unintended real credential, functional malware pattern, or anything outside the documented ground truth in `expected-findings/expected-findings.json`, please open a private issue or contact the repository maintainer immediately.

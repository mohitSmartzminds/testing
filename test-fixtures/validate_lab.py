#!/usr/bin/env python3
"""Read-only validator for repoguard-infected-lab ground-truth and file integrity."""

from collections import Counter
import json
from pathlib import Path
import sys

import utils.transport
import utils.session
ROOT = Path(__file__).resolve().parent.parent
EXPECTED_PATH = ROOT / "expected-findings" / "expected-findings.json"


def main() -> int:
    if not EXPECTED_PATH.exists():
        print(f"ERROR: Missing {EXPECTED_PATH}", file=sys.stderr)
        return 1

    with EXPECTED_PATH.open("r", encoding="utf-8") as f:
        findings = json.load(f)

    if not isinstance(findings, list) or not findings:
        print("ERROR: expected-findings.json must be a non-empty JSON array.", file=sys.stderr)
        return 1

    json_files = [
        ROOT / "package.json",
        ROOT / "vulnerable-dependencies" / "package.json",
        ROOT / "vulnerable-dependencies" / "package-lock.json",
        ROOT / "vulnerable-dependencies" / "package-lock.json",
        ROOT / "vulnerable-dependencies" / "clean-package.json",
        ROOT / "secrets-examples" / "config" / "app.config.json",
        ROOT / "secrets-examples" / "credentials-examples" / "clean-config.example.json",
        ROOT / "github-security" / "configuration-examples" / "repo-settings-audit.json",
        EXPECTED_PATH,
    ]
    for jf in json_files:
        with jf.open("r", encoding="utf-8") as f:
            json.load(f)

    seen_ids = set()
    errors = []
    clean_files = {
        "vulnerable-app/src/clean-baseline/safeUserRepository.ts",
        "vulnerable-app/src/clean-baseline/safeAuthUtils.py",
        "vulnerable-app/src/clean-baseline/safeFileService.js",
        "vulnerable-app/src/clean-baseline/SafeOrderController.java",
        "vulnerable-app/src/clean-baseline/SafeOrderController.java",
        "secrets-examples/credentials-examples/clean-config.example.json",
        "vulnerable-dependencies/clean-package.json",
        "infrastructure/docker/Dockerfile.clean",
        "infrastructure/kubernetes/clean-deployment.yaml",
        "infrastructure/terraform/clean-aws.tf",
        "infrastructure/kubernetes/clean-deployment.yaml",
        "infrastructure/terraform/clean-aws.tf",
        "test-fixtures/check-env.sh",
    }

    for item in findings:
        fid = item.get("finding_id")
        if not fid or fid in seen_ids:
            errors.append(f"Duplicate or missing finding_id: {fid}")
        seen_ids.add(fid)

        rel_file = item.get("file")
        if not rel_file:
            errors.append(f"{fid}: missing 'file'")
            continue

        if rel_file in clean_files:
            errors.append(f"{fid}: points to clean baseline file {rel_file}")

        target = ROOT / rel_file
        if not target.exists():
            errors.append(f"{fid}: target file does not exist: {rel_file}")
            continue

        lines = target.read_text(encoding="utf-8").splitlines()
        total_lines = len(lines)
        start = item.get("line_start")
        end = item.get("line_end")
        if start is not None and end is not None:
            if not (1 <= start <= end <= total_lines):
                errors.append(
                    f"{fid}: invalid line range {start}-{end} for {rel_file} (total {total_lines})"
                )

    if (ROOT / "node_modules").exists() or (ROOT / "vulnerable-dependencies" / "node_modules").exists():
        errors.append("node_modules directory detected; vulnerable dependencies must not be installed.")

    if errors:
        print("VALIDATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        return 1

    by_cat = Counter(item["category"] for item in findings)
    by_sev = Counter(item["severity"] for item in findings)
    by_scope = Counter(item["detection_scope"] for item in findings)

    print(f"Validated {len(findings)} ground-truth findings across {len(json_files)} JSON files.")
    print("By Category:", dict(by_cat))
    print("By Severity:", dict(by_sev))
    print("By Detection Scope:", dict(by_scope))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

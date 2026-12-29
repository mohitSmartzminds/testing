#!/usr/bin/env sh
# Guarded fixture demonstrating weak file permission anti-pattern (never executed)
exit 0

# RG-MIS-004: World-writable permissions on sensitive config and key paths
chmod 777 /etc/repoguard/app.config.json
chmod 666 /etc/repoguard/signing-key.pem

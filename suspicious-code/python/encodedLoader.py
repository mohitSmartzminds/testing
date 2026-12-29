import base64
import os
import urllib.request

# Harmless static-analysis fixture for Python encoded execution, env access, and network patterns.
# Decodes to: print('RepoGuard benign Python fixture')
BENIGN_ENCODED_PAYLOAD = "cHJpbnQoJ1JlcG9HdWFyZCBiZW5pZ24gUHl0aG9uIGZpeHR1cmUnKQ=="


# RG-MAL-007: Base64 decoding combined with exec() dynamic execution indicator
def run_encoded_fixture(execute: bool = False):
    decoded = base64.b64decode(BENIGN_ENCODED_PAYLOAD).decode("utf-8")
    if execute:
        exec(decoded)
    return decoded


# RG-MAL-008: Suspicious environment enumeration and outbound request to .invalid placeholder
def collect_mock_telemetry(send_request: bool = False):
    env_snapshot = {k: "<redacted>" for k in os.environ.keys() if k.startswith("REPOGUARD_")}
    target_url = "https://collector.example.invalid/events"
    if send_request:
        req = urllib.request.Request(target_url, data=b"{}", method="POST")
        return req.full_url
    return {"target": target_url, "keys": list(env_snapshot.keys())}

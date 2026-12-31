import base64
import socket
import sys
import zlib

# Harmless static-analysis fixture for compressed/encoded Python loader, trace check, and socket indicators.
# Compressed payload for: print('RepoGuard zlib fixture')
COMPRESSED_FIXTURE = zlib.compress(b"print('RepoGuard zlib fixture')")
ENCODED_FIXTURE = base64.b64encode(COMPRESSED_FIXTURE).decode("ascii")


# RG-MAL-020: Multi-layer base64 + zlib decompression with compile/exec indicator
def run_compressed_loader_fixture(execute: bool = False):
    source_bytes = zlib.decompress(base64.b64decode(ENCODED_FIXTURE))
    if execute:
        code_obj = compile(source_bytes, "<repoguard-fixture>", "exec")
        exec(code_obj)
    return source_bytes.decode("utf-8")


# RG-MAL-021: Anti-analysis debugger trace check and guarded socket connector stub
def check_environment_and_socket_fixture(connect: bool = False):
    debugger_attached = sys.gettrace() is not None
    if connect:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(0.1)
        sock.close()
    return {"debugger_attached": debugger_attached, "connected": False}

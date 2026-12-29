import codecs
import subprocess

# Harmless static-analysis fixture for Python suspicious indicators (never executed).

# RG-MAL-014: Obfuscated ROT13 string decoding indicator ("repoguard_rot13_fixture")
OBFUSCATED_TAG = "ercbthneq_ebg13_svkgher"


def decode_rot13_fixture() -> str:
    return codecs.decode(OBFUSCATED_TAG, "rot_13")


# RG-MAL-015: Guarded subprocess shell=True and site-packages .pth startup indicator
def inspect_startup_hook_fixture(execute: bool = False):
    pth_target = "/tmp/repoguard_sitecustomize_mock.pth"
    cmd = "echo RepoGuard-python-shell-fixture"
    if execute:
        proc = subprocess.Popen(cmd, shell=True, stdout=subprocess.PIPE)
        return proc.pid
    return {"pth_target": pth_target, "cmd": cmd}

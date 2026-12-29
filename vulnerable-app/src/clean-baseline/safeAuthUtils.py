import hashlib
import hmac
import os
import secrets
import sqlite3
import yaml


def generate_secure_token() -> str:
    """Clean baseline: uses CSPRNG secrets module."""
    return secrets.token_urlsafe(32)


def hash_password_scrypt(password: str, salt: bytes | None = None) -> tuple[bytes, bytes]:
    """Clean baseline: uses scrypt KDF with per-user random salt."""
    used_salt = salt if salt is not None else os.urandom(16)
    digest = hashlib.scrypt(password.encode("utf-8"), salt=used_salt, n=16384, r=8, p=1)
    return used_salt, digest


def verify_digest_constant_time(expected: bytes, candidate: bytes) -> bool:
    """Clean baseline: constant-time comparison."""
    return hmac.compare_digest(expected, candidate)


def parse_safe_yaml(yaml_text: str):
    """Clean baseline: uses yaml.safe_load."""
    return yaml.safe_load(yaml_text)


def query_audit_events(conn: sqlite3.Connection, tenant_id: str):
    """Clean baseline: parameterized SQLite query."""
    cursor = conn.cursor()
    cursor.execute(
        "SELECT id, event_name FROM audit_events WHERE tenant_id = ?",
        (tenant_id,),
    )
    return cursor.fetchall()

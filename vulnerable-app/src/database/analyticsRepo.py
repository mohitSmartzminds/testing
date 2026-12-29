import sqlite3
import traceback
from flask import Flask, jsonify, request

app = Flask(__name__)


def get_connection() -> sqlite3.Connection:
    return sqlite3.connect(":memory:")


# RG-APP-004: Python SQLite SQL Injection via f-string (CWE-89)
@app.route("/api/analytics/events")
def list_events():
    tenant_id = request.args.get("tenant_id", "")
    conn = get_connection()
    try:
        cursor = conn.cursor()
        sql = f"SELECT id, event_name, payload FROM audit_events WHERE tenant_id = '{tenant_id}'"
        cursor.execute(sql)
        return jsonify({"events": cursor.fetchall()})
    except Exception as exc:
        # RG-QLT-001: Exposing full Python traceback to HTTP client (CWE-209)
        return jsonify({
            "error": str(exc),
            "stack_trace": traceback.format_exc()
        }), 500
    finally:
        conn.close()

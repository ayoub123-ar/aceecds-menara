"""
خادم اختياري خفيف بلغة Python لتشغيل الموقع محلياً مع واجهة API لحفظ رسائل التواصل في SQLite.
التشغيل: python3 backend/server.py
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import sqlite3

ROOT = Path(__file__).resolve().parent.parent
DB_PATH = Path(__file__).resolve().parent / "aceecds.db"


def init_db() -> None:
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                full_name TEXT NOT NULL,
                contact_info TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )


class SiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path == "/api/content":
            content_path = ROOT / "data" / "content.json"
            payload = content_path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/contact":
            self.send_error(404, "Endpoint not found")
            return
        length = int(self.headers.get("Content-Length", "0"))
        body = json.loads(self.rfile.read(length).decode("utf-8"))
        name = str(body.get("name", "")).strip()
        contact = str(body.get("contact", "")).strip()
        subject = str(body.get("subject", "")).strip()
        message = str(body.get("message", "")).strip()
        if len(name) < 3 or len(contact) < 5 or not subject or len(message) < 10:
            self._json(422, {"ok": False, "error": "بيانات غير مكتملة"})
            return
        with sqlite3.connect(DB_PATH) as conn:
            conn.execute(
                "INSERT INTO contact_messages (full_name, contact_info, subject, message) VALUES (?, ?, ?, ?)",
                (name, contact, subject, message),
            )
        self._json(201, {"ok": True, "message": "تم تسجيل رسالتك بنجاح"})

    def _json(self, code: int, data: dict) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", 8000), SiteHandler)
    print("ACEECDS server running on http://127.0.0.1:8000")
    server.serve_forever()

"""Local-only Signal demo server. Run with python server.py."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
from signal_core import analyze

ROOT = Path(__file__).resolve().parent
ASSETS = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript"), "/style.css": ("style.css", "text/css"), "/sample.json": ("data/sample.json", "application/json")}

class Handler(BaseHTTPRequestHandler):
    def send_bytes(self, status, data, mime):
        self.send_response(status)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def reply(self, status, payload):
        self.send_bytes(status, json.dumps(payload).encode(), "application/json")

    def do_GET(self):
        if self.path not in ASSETS:
            self.reply(404, {"error":"Not found"})
            return
        path, mime = ASSETS[self.path]
        self.send_bytes(200, (ROOT / path).read_bytes(), mime)

    def do_POST(self):
        if self.path != "/api/analyze":
            self.reply(404, {"error":"Not found"})
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 500_000:
                raise ValueError("Request size must be between 1 and 500,000 bytes.")
            body = json.loads(self.rfile.read(size))
            if not isinstance(body, dict):
                raise ValueError("Request must be a JSON object.")
            self.reply(200, analyze(body.get("feedback"), body.get("mode", "offline")))
        except (ValueError, TypeError) as exc:
            self.reply(400, {"error": str(exc)})

if __name__ == "__main__":
    print("Signal is running at http://127.0.0.1:8000")
    ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()

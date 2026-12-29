#!/usr/bin/env python3
"""Seatsmith local server.

Runs the Seatsmith seating planner on your own computer and saves your plan
as a file in this folder (plans/plan.json), so nothing depends on one browser.

Usage:
    python seatsmith_server.py            # starts on http://127.0.0.1:8765 and opens your browser
    python seatsmith_server.py --port 9000
    python seatsmith_server.py --no-browser

Needs only Python 3.8+ (no extra packages).
"""
import argparse
import json
import os
import shutil
import socket
import sys
import threading
import time
import webbrowser
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
PLANS = os.path.join(HERE, "plans")
BACKUPS = os.path.join(PLANS, "backups")
EXPORTS = os.path.join(HERE, "exports")
PLAN_FILE = os.path.join(PLANS, "plan.json")
MAX_BODY = 20 * 1024 * 1024  # 20 MB
_backed_up = False
_lock = threading.Lock()


def write_atomic(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "wb") as f:
        f.write(data)
    os.replace(tmp, path)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=HERE, **kwargs)

    def log_message(self, fmt, *args):  # keep the console quiet except for API calls
        if self.path.startswith("/api/"):
            sys.stdout.write("%s  %s\n" % (datetime.now().strftime("%H:%M:%S"), fmt % args))

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, code, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n <= 0 or n > MAX_BODY:
            return None
        return self.rfile.read(n)

    def do_GET(self):
        if self.path == "/api/plan":
            if not os.path.exists(PLAN_FILE):
                return self.send_json(404, {"error": "no plan yet"})
            with open(PLAN_FILE, "rb") as f:
                data = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        if self.path.startswith(("/plans", "/exports")) or self.path.split("?")[0].endswith((".py", ".bat")):
            return self.send_json(404, {"error": "not found"})
        return super().do_GET()

    def do_POST(self):
        global _backed_up
        body = self.read_body()
        if body is None:
            return self.send_json(400, {"error": "empty or too large"})
        if self.path == "/api/plan":
            try:
                plan = json.loads(body.decode("utf-8"))
                assert isinstance(plan, dict) and ("items" in plan or "floors" in plan) and "guests" in plan
            except Exception:
                return self.send_json(400, {"error": "not a Seatsmith plan"})
            with _lock:
                if not _backed_up and os.path.exists(PLAN_FILE):
                    os.makedirs(BACKUPS, exist_ok=True)
                    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
                    shutil.copy2(PLAN_FILE, os.path.join(BACKUPS, "plan-%s.json" % stamp))
                    _backed_up = True
                write_atomic(PLAN_FILE, json.dumps(plan, indent=1).encode("utf-8"))
            return self.send_json(200, {"ok": True, "path": "plans/plan.json"})
        if self.path == "/api/roster":
            write_atomic(os.path.join(EXPORTS, "roster.csv"), b"\xef\xbb\xbf" + body)
            return self.send_json(200, {"ok": True, "path": "exports/roster.csv"})
        return self.send_json(404, {"error": "not found"})


def free_port(start):
    for p in range(start, start + 50):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", p))
                return p
            except OSError:
                continue
    raise SystemExit("No free port found near %d" % start)


def main():
    ap = argparse.ArgumentParser(description="Run Seatsmith locally")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--no-browser", action="store_true")
    args = ap.parse_args()

    if not os.path.exists(os.path.join(HERE, "app", "index.html")):
        raise SystemExit("app/index.html is missing. Keep the folder layout as it came.")

    port = free_port(args.port)
    url = "http://127.0.0.1:%d/" % port
    app_url = url + "app/index.html"
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print("Seatsmith is running at %s  (planner: %s)" % (url, app_url))
    print("Your plan is saved to: %s" % PLAN_FILE)
    print("Press Ctrl+C to stop.")
    if not args.no_browser:
        threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

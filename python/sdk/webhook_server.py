import json
import os
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import Set

from cutpro import verify_webhook

# Create the webhook once, with your public address, and keep the secret it answers:
# CutPro().api.create_webhook(url="https://example.com/webhooks/cutpro", events=["submission.completed", "render.completed"])
SECRET = os.environ["CUTPRO_WEBHOOK_SECRET"]
seen: Set[str] = set()  # a database in a real app: a delivery can come more than once


class Webhooks(BaseHTTPRequestHandler):
    def do_POST(self) -> None:
        body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        signed = verify_webhook(body, self.headers.get("CutPro-Signature"), SECRET)
        self.send_response(204 if signed else 401)
        self.end_headers()
        if not signed:
            return
        event = json.loads(body)
        if event["id"] in seen:
            return
        seen.add(event["id"])
        print(event["type"], event["data"]["id"])


HTTPServer(("", 3000), Webhooks).serve_forever()

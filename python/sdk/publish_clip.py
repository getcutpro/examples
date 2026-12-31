import sys
from datetime import datetime, timedelta, timezone

from cutpro import CutPro

if len(sys.argv) != 4:
    raise SystemExit("Usage: python publish_clip.py <video id> <submission id> <clip id>")
video_id, submission_id, clip_id = sys.argv[1:]

cutpro = CutPro()
connections = cutpro.api.list_connections(status="connected", platform="youtube")["connections"]
if not connections:
    raise SystemExit("Connect a YouTube account first: https://cut.pro/docs/en/whitelabel")

render = cutpro.api.render_clip(video_id, submission_id, clip_id)
post = cutpro.api.create_post(
    videos=[
        {
            "edit_id": render["edit_id"],
            "targets": [{"connection_id": connections[0]["id"], "metadata": {"youtube": {"title": "One HP left", "categoryId": "20", "privacyStatus": "private"}}}],
        }
    ],
    scheduled_at=(datetime.now(timezone.utc) + timedelta(hours=1)).isoformat(),
)
print(f"Post {post['id']} goes out at {post['scheduled_at']}")

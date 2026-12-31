import sys
import time

from cutpro import CutPro

cutpro = CutPro()
url = sys.argv[1] if len(sys.argv) > 1 else "https://www.youtube.com/watch?v=dQw4w9WgXcQ"

video = cutpro.api.analyze_video(url=url)
print(f"{video['title']}: {video['credits_cost']} credits")  # ask for a yes here in a real app

submission_id = cutpro.api.create_submission(video["id"])["id"]
# A server uses the `submission.completed` webhook instead: see webhook_server.py.
while (submission := cutpro.api.get_submission(video["id"], submission_id))["status"] != "completed":
    if submission["status"] == "failed":
        raise SystemExit(submission["error_code"])
    print(submission["status"])
    time.sleep(15)

for clip in cutpro.api.list_clips(video["id"], submission_id, sort="rating", limit=5)["clips"]:
    print(clip["id"], clip["title"])

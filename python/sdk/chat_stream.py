from cutpro import CutPro

cutpro = CutPro()
answer = cutpro.api.stream_chat_completion(
    model="deepseek/deepseek-v4.1-flash",
    messages=[{"role": "user", "content": "Write three titles for a video about coffee."}],
)
for event in answer:
    print(event["choices"][0]["delta"].get("content") or "", end="", flush=True)

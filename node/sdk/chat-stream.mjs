import { CutPro } from "@cutpro/sdk";

const cutpro = new CutPro();
const answer = cutpro.api.streamChatCompletion({
	model: "deepseek/deepseek-v4.1-flash",
	messages: [{ role: "user", content: "Write three titles for a video about coffee." }],
});
for await (const event of answer) process.stdout.write(event.choices[0]?.delta.content ?? "");

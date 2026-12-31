// Create the webhook once, with your public address, and keep the secret it answers:
// npx @cutpro/sdk create-webhook --url https://example.com/webhooks/cutpro --events submission.completed --events render.completed
import { createServer } from "node:http";
import { text } from "node:stream/consumers";
import { verifyWebhook } from "@cutpro/sdk";

const secret = process.env.CUTPRO_WEBHOOK_SECRET;
if (!secret) throw new Error("Set CUTPRO_WEBHOOK_SECRET");
const seen = new Set(); // a database in a real app: a delivery can come more than once

createServer(async (request, response) => {
	const body = await text(request);
	const signature = request.headers["cutpro-signature"];
	if (typeof signature !== "string" || !(await verifyWebhook(body, signature, secret))) return response.writeHead(401).end();
	response.writeHead(204).end(); // answer first, work later

	const event = JSON.parse(body);
	if (seen.has(event.id)) return;
	seen.add(event.id);
	console.log(event.type, event.data.id);
}).listen(3000, () => console.log("Listening on port 3000"));

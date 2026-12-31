import { CutPro } from "@cutpro/sdk";

const [videoId, submissionId, clipId] = process.argv.slice(2);
if (!videoId || !submissionId || !clipId) throw new Error("Usage: node publish-clip.mjs <video id> <submission id> <clip id>");

const cutpro = new CutPro();
const { connections } = await cutpro.api.listConnections({ status: "connected", platform: "youtube" });
const [account] = connections;
if (!account) throw new Error("Connect a YouTube account first: https://cut.pro/docs/en/whitelabel");

const render = await cutpro.api.renderClip({ videoId, submissionId, clipId });
const post = await cutpro.api.createPost({
	videos: [
		{
			edit_id: render.edit_id,
			targets: [{ connection_id: account.id, metadata: { youtube: { title: "One HP left", categoryId: "20", privacyStatus: "private" } } }],
		},
	],
	scheduled_at: new Date(Date.now() + 60 * 60_000).toISOString(),
});
console.log(`Post ${post.id} goes out at ${post.scheduled_at}. Cancel it with: npx @cutpro/sdk cancel-post ${post.id}`);

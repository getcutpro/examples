import { CutPro } from "@cutpro/sdk";

const cutpro = new CutPro();
const url = process.argv[2] ?? "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

const video = await cutpro.api.analyzeVideo({ url });
console.log(`${video.title}: ${video.credits_cost} credits`); // ask for a yes here in a real app

let submission = await cutpro.api.getSubmission({ videoId: video.id, submissionId: (await cutpro.api.createSubmission({ videoId: video.id })).id });
// A server uses the `submission.completed` webhook instead: see webhook-server.mjs.
while (submission.status !== "completed") {
	if (submission.status === "failed") throw new Error(submission.error_code ?? "UNKNOWN");
	await new Promise((resolve) => setTimeout(resolve, 15_000));
	submission = await cutpro.api.getSubmission({ videoId: video.id, submissionId: submission.id });
	console.log(submission.status);
}

const { clips } = await cutpro.api.listClips({ videoId: video.id, submissionId: submission.id, sort: "rating", limit: 5 });
for (const clip of clips) console.log(clip.id, clip.title);

import { asMarkdown } from "fumadocs-core/server";
import { DocCode } from "@/components/DocCode";
import { LOCAL_PROMPT, SERVER_PROMPT } from "@/lib/docs";

/** Code blocks for the docs' MDX pages whose text is a shared constant or built from one. */

/** The Docker Compose command every server step starts with. */
const COMPOSE = "docker compose -f deploy/compose.yml --env-file deploy/.env";

export function LocalPrompt() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode label="Prompt for your computer" code={LOCAL_PROMPT} />;
}

export function ServerPrompt() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode label="Prompt for a server" code={SERVER_PROMPT} />;
}

export function StartServicesCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="bash" label="Start the services" code={`${COMPOSE} up -d`} />;
}

export function AdminKeyCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="bash" label="Admin key" code={`${COMPOSE} exec convex ./generate_admin_key.sh`} />;
}

export function SetupBackendCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="bash" label="Set up the backend" code={`${COMPOSE} run --rm setup`} />;
}

export function CorsRuleCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return (
    <DocCode
      lang="json"
      label="CORS rule"
      code={`[
  {
    "AllowedOrigins": ["https://app.example.com"],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"]
  }
]`}
    />
  );
}

export function UpdateServerCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="bash" label="Update on a server" code={`git pull\n${COMPOSE} pull\n${COMPOSE} up -d\n${COMPOSE} run --rm setup`} />;
}

const WEBHOOK_CALL = `curl -X POST "https://<your backend web address>/automations/hook?id=<automation id>" \\
  -H "X-Takewon-Token: <token>" \\
  -H "Idempotency-Key: episode-4" \\
  -H "content-type: application/json" \\
  -d '{"file_url": "https://files.example/interview.mp4", "callback_url": "https://n8n.example/webhook/done"}'`;

export function WebhookCallCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="bash" label="Start a run" code={WEBHOOK_CALL} />;
}

const RUN_STATUS = `{
  "run_id": "…",
  "automation_id": "…",
  "automation": "From n8n",
  "status": "done",
  "error": null,
  "files": ["https://…/clip-1.mp4"],
  "started_at": 1763795000000,
  "finished_at": 1763795090000
}`;

export function RunStatusCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="json" label="Run status" code={RUN_STATUS} />;
}

const SEND_ON = `{
  "run_id": "…",
  "automation_id": "…",
  "automation": "Clips For Shorts",
  "step": "Send to a URL",
  "files": ["https://…/clip-1.mp4", "https://…/clip-2.mp4"],
  "trigger": { "file_url": "https://…/interview.mp4" }
}`;

export function SendOnBodyCode() {
  asMarkdown(); // its code block renders as Markdown for AI too
  return <DocCode lang="json" label="Send to a URL body" code={SEND_ON} />;
}

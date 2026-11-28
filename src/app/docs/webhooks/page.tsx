import { DocCode } from "@/components/DocCode";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Start automations from other apps",
  "Start a takewon automation with a webhook from n8n, a script or a form, follow the run, check the signed callback, and send files on from a run.",
  "/docs/webhooks",
);

const CALL = `curl -X POST "https://<your backend web address>/automations/hook?id=<automation id>" \\
  -H "X-Takewon-Token: <token>" \\
  -H "Idempotency-Key: episode-4" \\
  -H "content-type: application/json" \\
  -d '{"file_url": "https://files.example/interview.mp4", "callback_url": "https://n8n.example/webhook/done"}'`;

const STATUS = `{
  "run_id": "…",
  "automation_id": "…",
  "automation": "From n8n",
  "status": "done",
  "error": null,
  "files": ["https://…/clip-1.mp4"],
  "started_at": 1763795000000,
  "finished_at": 1763795090000
}`;

const SEND_ON = `{
  "run_id": "…",
  "automation_id": "…",
  "automation": "Clips For Shorts",
  "step": "Send to a URL",
  "files": ["https://…/clip-1.mp4", "https://…/clip-2.mp4"],
  "trigger": { "file_url": "https://…/interview.mp4" }
}`;

export default function WebhooksPage() {
  return (
    <DocPage
      title="Start automations from other apps"
      updated={DOCS_UPDATED}
      lead={
        <>
          An automation whose trigger is Webhook starts a run each time another app, such as n8n, a script or a form, sends a POST to its address. Copy
          the address from the trigger panel in the automation&apos;s editor. The automation has to be switched on.
        </>
      }
    >
      <h2>Sending a call</h2>
      <DocCode label="Start a run" code={CALL} />
      <ul>
        <li>
          <strong>The token</strong> goes in an <code>X-Takewon-Token</code> header, as <code>Authorization: Bearer &lt;token&gt;</code>, or in the
          address as <code>&amp;token=</code>. A header keeps it out of server logs.
        </li>
        <li>
          <strong>
            <code>file_url</code>
          </strong>{" "}
          (or <code>url</code>) is the file the run works on. <code>files</code> hands over several links at once, up to 100.
        </li>
        <li>Everything else in the body is kept with the run, and its steps can use it.</li>
        <li>
          <code>Idempotency-Key</code> is optional. Send the same key again within a day and no second run starts: the answer is the first run, with{" "}
          <code>&quot;repeat&quot;: true</code>.
        </li>
        <li>
          <code>callback_url</code> is optional. When the run ends, its report is posted there.
        </li>
      </ul>

      <h2>The answer</h2>
      <p>
        A new run answers <code>202</code> with a <code>run_id</code> and a <code>status_url</code>. A call it cannot use answers <code>422</code> with
        what is wrong, a wrong token <code>403</code>, and a switched off automation <code>409</code>.
      </p>

      <h2>How the run went</h2>
      <p>
        A GET to <code>status_url</code>, with the token sent the same ways as above, answers:
      </p>
      <DocCode label="Run status" code={STATUS} />
      <p>
        <code>status</code> is <code>running</code>, <code>waiting</code>, <code>done</code>, <code>failed</code> or <code>cancelled</code>.{" "}
        <code>files</code> holds the finished files once it is done.
      </p>

      <h2>The callback</h2>
      <p>
        When the run ends, the same report is posted to <code>callback_url</code> as JSON. It carries an{" "}
        <code>X-Takewon-Signature: sha256=&lt;hex&gt;</code> header: the HMAC SHA256 of the body, keyed with the automation&apos;s token. Check it before
        you trust the post. If the address does not answer with a 2xx, it is tried again after 30 seconds, 2 minutes and 10 minutes, then left.
      </p>

      <h2>Sending files on from a run</h2>
      <p>
        Put a Send to a URL step in an automation, and it posts the files that reach it to an address you give, such as an n8n webhook, then hands the
        same files to the next step. The body is JSON:
      </p>
      <DocCode label="Send to a URL body" code={SEND_ON} />
      <p>
        It is signed the same way, in <code>X-Takewon-Signature</code>. If the address does not answer with a 2xx, it is tried again after 30 seconds, 2
        minutes and 10 minutes; after that the step fails, and an If it fails path after it can pick up from there.
      </p>
      <DocHelp />
    </DocPage>
  );
}

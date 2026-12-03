import Link from "next/link";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { APP_URL } from "@/lib/contact";
import { DOCS_UPDATED } from "@/lib/docs";

export const metadata = docMetadata(
  "Bring in Zoom recordings",
  "Connect Zoom to takewon so cloud recordings come into the Library by themselves, bring in past meetings, and disconnect or remove the app.",
  "/docs/zoom",
);

export default function ZoomPage() {
  return (
    <DocPage
      title="Bring in Zoom recordings"
      updated={DOCS_UPDATED}
      lead={
        <>
          When Zoom finishes a cloud recording of your meeting, takewon brings its video into the Library, ready to clip. Recordings saved only on your
          own computer do not come in; record to the cloud.
        </>
      }
    >
      <h2>Before you start</h2>
      <ul>
        <li>A Zoom plan with cloud recording (Pro or higher), with cloud recording switched on.</li>
        <li>A takewon account. In the dashboard, Zoom is under Settings, Integrations, Zoom.</li>
      </ul>

      <h2>Connect your Zoom</h2>
      <ol>
        <li>
          In <a href={`${APP_URL}/settings/integrations/zoom`}>Settings, Integrations, Zoom</a>, press <strong>Connect Zoom</strong>.
        </li>
        <li>Sign in to Zoom if it asks, check what takewon may see, and press Allow.</li>
        <li>
          You come back to the Zoom page, which shows the Zoom account you connected.
        </li>
      </ol>
      <p>Each person on a team connects their own Zoom. takewon only sees the recordings of meetings that person hosts.</p>

      <h3>The whole Zoom account (optional)</h3>
      <p>
        A team owner or admin who is also an admin of the company&apos;s Zoom account can press <strong>Connect whole Zoom account</strong>{" "}
        instead. Then every host&apos;s cloud recordings in that Zoom account come in, so people on the team do not each have to connect. A Zoom
        account can be connected as a whole to one team.
      </p>

      <h2>Use it</h2>
      <ul>
        <li>
          <strong>New recordings come in by themselves.</strong> Leave <strong>Bring in new recordings by themselves</strong> on. A few minutes
          after Zoom finishes a recording, its video appears in the Library, named after the meeting and its date, and any automation set to run on an
          upload starts.
        </li>
        <li>
          <strong>Past meetings.</strong> On the <strong>Past Recordings</strong> tab, press <strong>Show the last 30 days</strong> and bring in any meeting on the list.
        </li>
        <li>takewon picks the best video Zoom made: the shared screen with the speaker first, then the speaker view. A meeting with only audio comes in as audio.</li>
      </ul>

      <h2>What takewon reads from Zoom</h2>
      <ul>
        <li>Your Zoom name, email address and account, to show who is connected.</li>
        <li>The list of your cloud recordings, and the recording files you bring in.</li>
        <li>For a whole account, the list of the account&apos;s users, to find each host&apos;s recordings.</li>
      </ul>
      <p>
        takewon does not join meetings, read chats, or change anything in Zoom. See the <Link href="/privacy">Privacy Policy</Link> for how
        long things are kept.
      </p>

      <h2>Disconnect or remove the app</h2>
      <ul>
        <li>
          In <a href={`${APP_URL}/settings/integrations/zoom`}>Settings, Integrations, Zoom</a>, press <strong>Disconnect</strong> next to your Zoom or next to Whole Zoom
          account. takewon gives up its access at Zoom and deletes the sign-in it kept.
        </li>
        <li>
          Or remove takewon in Zoom: in the Zoom App Marketplace, open Manage, then Added Apps, and press Remove next to takewon. takewon is told
          and deletes the sign-in it kept for that Zoom account.
        </li>
        <li>Recordings already brought in stay in your Library until you delete them there.</li>
      </ul>

      <h2>If something does not work</h2>
      <ul>
        <li>
          <strong>A recording did not come in.</strong> Check that it was recorded to the cloud and that Zoom has finished processing it, then
          use Show the last 30 days on the Past Recordings tab to bring it in.
        </li>
        <li>
          <strong>Zoom is not set up on this dashboard yet.</strong> On your own copy of takewon, Zoom needs its app keys first; see the setup
          steps that come with your copy.
        </li>
      </ul>

      <DocHelp />
    </DocPage>
  );
}

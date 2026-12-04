import { APP_URL, COMPANY, CONTACT_EMAIL, CONTACT_HREF, PRIVACY_UPDATED } from "@/lib/contact";
import { DocPage, docMetadata } from "@/components/DocPage";

export const metadata = docMetadata(
  "Privacy Policy",
  "What takewon collects, why, who helps run it, how long it is kept, and how to see, change or delete it.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <DocPage
      title="Privacy Policy"
      updated={PRIVACY_UPDATED}
      lead={
        <>
          {COMPANY} builds and runs takewon. This page says what we collect when you use takewon.com, the takewon dashboard at{" "}
          {APP_URL.replace("https://", "")} and the takewon connector for AI chat apps, what we do with it, and what you can do about it.
        </>
      }
    >
      <h2 data-clip="Collect">What we collect</h2>
      <table className="doc-table">
        <thead>
          <tr>
            <th scope="col">What</th>
            <th scope="col">Examples</th>
            <th scope="col">Why</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Account details</td>
            <td>Name, email address, password (stored only as a hash), or your Google profile if you sign in with Google</td>
            <td>To sign you in and tell you about your account</td>
          </tr>
          <tr>
            <td>Team details</td>
            <td>Team name, who is on it and their roles, invitations, clients you add</td>
            <td>To share work inside your team and keep other teams out</td>
          </tr>
          <tr>
            <td>Your content</td>
            <td>Videos, audio and images you upload or link, the clips, captions, transcripts and other files made from them</td>
            <td>To do the work you ask for and give you the results</td>
          </tr>
          <tr>
            <td>Automations and runs</td>
            <td>The automations you build, each run&apos;s steps, approvals and comments</td>
            <td>To run them, show you how they went and ask the right people to review</td>
          </tr>
          <tr>
            <td>Agent chats</td>
            <td>What you ask the takewon agent and what it answers, in the dashboard or a team chat app</td>
            <td>To answer you and keep the conversation going</td>
          </tr>
          <tr>
            <td>Connections</td>
            <td>Tokens for services you connect (for example Slack, Discord, Dropbox, Zoom or Google Meet), stored encrypted</td>
            <td>To fetch recordings and send results where you asked</td>
          </tr>
          <tr>
            <td>AI app connections</td>
            <td>Which AI apps you allowed to reach your team, and when. They sign in as you; there are no keys to make</td>
            <td>So those apps can act for you, and so you can see and remove them</td>
          </tr>
          <tr>
            <td>Site sign-ins</td>
            <td>Sign-ins you paste for a site so its links can be downloaded, stored encrypted</td>
            <td>To download links from that site, and nothing else</td>
          </tr>
          <tr>
            <td>Files from this computer</td>
            <td>New files the desktop app finds in the folders you tick, such as your Zoom or OBS recordings</td>
            <td>To bring them into your library and start the automations you set</td>
          </tr>
          <tr>
            <td>Usage and security records</td>
            <td>Sign-in attempts, IP address, browser, error logs</td>
            <td>To keep accounts safe, stop abuse and fix problems</td>
          </tr>
          <tr>
            <td>Messages to us</td>
            <td>Beta applications, questions and problems you send from Get Help, emails to {CONTACT_EMAIL}, videos you try on the website</td>
            <td>To answer you and show you what takewon does</td>
          </tr>
          <tr>
            <td>Product news</td>
            <td>Your email address, if you ticked the box and confirmed it</td>
            <td>To send occasional news about takewon, until you unsubscribe</td>
          </tr>
        </tbody>
      </table>
      <p>
        We do not sell your information, use it for advertising, or use your content to train AI models. We only use it to run takewon for you.
      </p>

      <h2 data-clip="AI apps">AI chat apps</h2>
      <p>
        When you connect an AI chat app (such as Claude or ChatGPT) to takewon, that app sends us only what it needs for the tool it calls: for example
        which automation to start or which approval to decide. It can only reach the team you chose when you allowed it, and only what your account
        can do there. What you type into that app is handled by the app&apos;s maker under their own privacy policy; we never ask the app for your chat
        history or other conversations. You can remove an app&apos;s access at any time under Settings, Integrations, AI Apps in the dashboard.
      </p>

      <h2 data-clip="Zoom">Zoom</h2>
      <p>
        When you connect Zoom, takewon reads your Zoom name, email address and account id, the list of your cloud recordings, and the recording
        files you bring in or that come in by themselves. We use this only to bring those recordings into your Library and run your automations on them. We
        keep the Zoom sign-in encrypted, and delete it when you disconnect in Settings or remove takewon from Zoom. Recordings already brought in
        stay in your Library until you delete them. takewon does not join meetings, read chats or change anything in Zoom.
      </p>

      <h2 data-clip="Google">Google</h2>
      <p>
        When you connect Google, takewon reads your Google name, email address and profile picture, your Google Meet recordings and the meetings
        they came from, the names of those meetings in Google Calendar, and, if you connect Google Drive, the Drive folders you choose to watch.
        When an automation sends results to Drive, takewon writes them only into the takewon folders it makes there. We use this only to bring those
        recordings and files into your Library, run your automations on them and send results where you asked. We keep the Google sign-in
        encrypted, and delete it when you disconnect in Settings or remove takewon from your Google Account.
      </p>
      <p>
        takewon&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited
        Use requirements. We do not sell Google user data, use it for advertising, or use it to train AI models. People at takewon do not read it,
        unless you ask us to help with a problem, it is needed for security or the law requires it. It is shared only with the services listed
        below that run takewon for you, and only to do what you asked.
      </p>

      <h2 data-clip="Microsoft">Microsoft Teams and Microsoft 365</h2>
      <p>
        When you link your Microsoft account, takewon reads your name, email address, Microsoft account id and your organization&apos;s id, so it
        knows who you are on your team. With Microsoft 365 connected, it reads the meeting recordings and files you bring in, to put them in your
        Library and run your automations on them. In Teams, the takewon agent reads the messages you send it in your own chat with it and the ones
        that tag it in a channel or group chat. In a channel it was added to, Teams also shows it untagged replies; takewon uses only replies in a
        review thread it posted, adds them to that review, and ignores the rest without keeping them. It posts its answers and the alerts you set up,
        and keeps the names of the teams and channels they go to. We keep Microsoft sign-ins encrypted and delete them when you disconnect in
        Settings. Removing takewon from Teams stops it reading anything there. Messages and recordings already in takewon follow the rules under How
        long we keep it.
      </p>

      <h2 data-clip="Chat apps">Slack, Discord and Telegram</h2>
      <p>
        When your team adds takewon to Slack, Discord or Telegram, takewon receives the messages that mention it, the messages people send it
        directly, and replies in the threads it is part of. In a Telegram group, Telegram may pass it the group&apos;s other messages too; takewon
        answers only the ones that mention it or reply to it. To know who wrote, takewon reads the writer&apos;s name and account id in that app, and in
        Slack their email address, and matches them to a person on your team. Videos someone sends it in Slack are copied into your team&apos;s storage
        and Library. It also reads the list of channels, so you can pick one for review activity. What you ask the agent there, and its answers, are
        kept like any other agent chat. Your Slack workspace&apos;s access token is stored encrypted; we delete it, with the Slack people and review
        threads linked to it, when you disconnect Slack in Settings or your workspace removes the takewon app. Removing a Discord server or Telegram
        group, or unlinking your own account, in Settings deletes that link.
      </p>
      <p>
        The takewon agent&apos;s answers come from an AI model and can be wrong. Check what it tells you before you rely on it.
      </p>

      <h2 data-clip="Helpers">Who helps us run takewon</h2>
      <p>We share information only with the services that run takewon for us, and only what each one needs:</p>
      <ul>
        <li>
          <strong>Hosting:</strong> Vercel (the website and dashboard), Hostinger (the servers that store data and process media), Cloudflare (domain
          names).
        </li>
        <li>
          <strong>Storage:</strong> the file storage your team connects, or ours if your team uses takewon&apos;s.
        </li>
        <li>
          <strong>AI:</strong> Anthropic, which runs the model behind the takewon agent. Your chats with the agent, and the details of your work it needs
          to answer, are sent to it.
        </li>
        <li>
          <strong>Email:</strong> toSend, which delivers sign-in, invitation, alert and support emails.
        </li>
        <li>
          <strong>Customer list:</strong> FluentCRM, run by Otaku Solutions, which keeps the name, email address, team and plan of each account so we
          can look after customers.
        </li>
        <li>
          <strong>Agent logs:</strong> PostHog, which receives a record of each agent run (what was asked, which tools ran, how long it took) so we can
          find and fix problems.
        </li>
        <li>
          <strong>Services you connect:</strong> when you connect Slack, Discord, Telegram, Microsoft, Zoom, Google, Dropbox or another service, we send
          and receive what that connection is for.
        </li>
      </ul>
      <p>We may also share information when the law requires it, or to protect people from harm.</p>

      <h2 data-clip="Keeping">How long we keep it</h2>
      <ul>
        <li>Your account, team, automations and content: for as long as the account exists. A file or automation you delete in the dashboard is removed.</li>
        <li>When an account is deleted, we remove its data within 30 days, except what the law requires us to keep.</li>
        <li>Videos tried on the website: deleted after 7 days.</li>
        <li>Security records: only as long as they are needed to keep accounts safe.</li>
      </ul>
      <p>If you run your own copy of takewon on your own computer or a server you own, your data stays there and this policy covers only what you send us directly.</p>

      <h2 data-clip="Choices">Your choices</h2>
      <p>
        You can see and change your account details under Account settings, and delete your own content in the dashboard. To get a copy of your data, or
        to delete your account and everything in it, email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a> from the address on the account. We answer within 30
        days. Depending on where you live, you may have further rights over your information; ask us and we will help.
      </p>

      <h2 data-clip="Security">Security</h2>
      <p>
        Traffic is encrypted, passwords and keys are stored only as hashes, connection tokens are encrypted, and each team&apos;s data is kept apart.
        No system is perfectly safe; if something goes wrong that affects your information, we will tell you.
      </p>

      <h2 data-clip="Children">Children</h2>
      <p>takewon is not for children under 13, and we do not knowingly collect their information.</p>

      <h2 data-clip="Changes">Changes</h2>
      <p>If we change this policy, we update the date at the top, and we email account holders about any change that matters.</p>

      <h2 data-clip="Contact">Contact</h2>
      <p>
        Questions about privacy: <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
      </p>
    </DocPage>
  );
}

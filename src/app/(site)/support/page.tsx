import { APP_URL, CONTACT_EMAIL, CONTACT_HREF, DISCORD_URL, LEGAL_UPDATED } from "@/lib/contact";
import Link from "next/link";
import { DocPage, docMetadata } from "@/components/DocPage";
import { BrandIcon, icons } from "@/components/brand/Logo";

export const metadata = docMetadata(
  "Support",
  "How to get help with takewon: Get Help in the app, email if you can't sign in, what to include, and where to look first.",
  "/support",
);

export default function SupportPage() {
  return (
    <DocPage
      title="Support"
      updated={LEGAL_UPDATED}
      lead={
        <>
          In the app, choose Get Help at the bottom of the side menu to ask a question or report a problem. A person answers, and the answer comes
          to you by email too. Can&apos;t sign in? Email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
        </>
      }
    >
      <h2 data-clip="Get Help">Get Help in the app</h2>
      <ul>
        <li>
          <strong>Ask a Question</strong> or <strong>Report a Problem</strong> from <a href={`${APP_URL}/help`}>Get Help</a>. It tells us which page you
          were on and your latest run, so you don&apos;t have to.
        </li>
        <li>
          <strong>Your Questions</strong> keeps every question you asked, open or solved, with our answers.
        </li>
        <li>You can also ask the takewon agent, or an AI app you connected, to send us a question for you.</li>
      </ul>

      <h2 data-clip="Hours">Support hours</h2>
      <p>
        Monday to Friday, 9 AM to 5 PM Pacific time, except US public holidays. We send a first reply within one business day; most questions
        are answered the same day.
      </p>

      <h2 data-clip="Community">The takewon Discord</h2>
      <p>
        Ask other takewon users how they set things up, and share what you made. Questions about your account or billing go to{" "}
        <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        <a className="btn ghost doc-discord" href={DISCORD_URL}>
          <BrandIcon icon={icons.discord} />
          Join the takewon Discord
        </a>
      </p>

      <h2 data-clip="Include">What to include</h2>
      <ul>
        <li>If you email us, the email address on your takewon account and your team&apos;s name.</li>
        <li>What you did, what you expected, and what happened instead.</li>
        <li>For a run that went wrong, a link to it from the dashboard. It shows us every step and its log.</li>
        <li>For an AI chat app, which app it was (Claude, ChatGPT, Cursor or another) and what you asked it.</li>
      </ul>
      <p>Never send your password or a key. We will never ask for them.</p>

      <h2 data-clip="First">Look here first</h2>
      <ul>
        <li>
          <strong>A run failed:</strong> open it in the dashboard at <a href={APP_URL}>{APP_URL.replace("https://", "")}</a>. The step that stopped says why.
        </li>
        <li>
          <strong>Connecting an AI chat app:</strong> see <Link href="/docs/ai-apps">Use takewon from AI apps</Link>.
        </li>
        <li>
          <strong>Zoom recordings:</strong> see <Link href="/docs/zoom">Bring in Zoom recordings</Link>.
        </li>
        <li>
          <strong>Plans and prices:</strong> see <Link href="/pricing">Pricing</Link>.
        </li>
      </ul>

      <h2 data-clip="Privacy">Privacy and your data</h2>
      <p>
        To get a copy of your data or delete your account, email us from the address on the account. The <Link href="/privacy">Privacy Policy</Link>{" "}
        explains what we keep and for how long.
      </p>

      <h2 data-clip="Security">Security</h2>
      <p>
        Found a security problem? Email <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a> with &ldquo;Security&rdquo; in the subject. We reply quickly and
        credit you if you want.
      </p>
    </DocPage>
  );
}

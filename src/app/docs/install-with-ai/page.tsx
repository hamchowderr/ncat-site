import Link from "next/link";
import { DocCode } from "@/components/DocCode";
import { DocHelp } from "@/components/DocHelp";
import { DocPage, docMetadata } from "@/components/DocPage";
import { DOCS_UPDATED, LOCAL_PROMPT, SERVER_PROMPT } from "@/lib/docs";

export const metadata = docMetadata(
  "Install with your AI agent",
  "Two prompts to paste into Claude Code, Codex, Cursor or another coding agent: one installs takewon on your computer, one on a server you own.",
  "/docs/install-with-ai",
);

export default function InstallWithAiPage() {
  return (
    <DocPage
      title="Install with your AI agent"
      updated={DOCS_UPDATED}
      lead={
        <>
          An AI coding agent that can run terminal commands, such as Claude Code, Codex or Cursor, can install takewon for you. Paste in the prompt
          for where takewon will run: your own computer, or a server you own.
        </>
      }
    >
      <h2>Before you start</h2>
      <p>
        Have everything in <Link href="/docs/requirements">What you need</Link> ready, including the GitHub account with your invitation. The agent
        asks for each item when it needs it.
      </p>

      <h2>On your own computer</h2>
      <p>The default. Run the agent on the computer takewon will run on: a Mac, a Windows PC or a Linux computer. You type every key into the app or the settings file yourself. Automations run while that computer is on and awake.</p>
      <DocCode label="Prompt for your computer" code={LOCAL_PROMPT} />

      <h2>On a server you own</h2>
      <p>
        For a Linux server you rent, so automations keep running while your own computer is off. Run the agent on your own computer, with the
        server&apos;s address and an SSH sign in for it, and replace <code>&lt;user&gt;@&lt;server address&gt;</code> in the prompt. The agent runs the
        server&apos;s commands over SSH.
      </p>
      <DocCode label="Prompt for a server" code={SERVER_PROMPT} />

      <h2>What the agent does</h2>
      <ol>
        <li>Checks the computer against the minimum, and stops if it falls short.</li>
        <li>On your computer, picks the desktop app or the command line, and says which. On a server, checks the SSH sign in first.</li>
        <li>Installs Docker and the GitHub CLI, asking before anything that needs administrator rights or changes the firewall.</li>
        <li>Has you sign in to GitHub in your own terminal, then gets the code.</li>
        <li>Sets takewon up and starts it, without ever printing a key.</li>
        <li>Checks that every part answers, on the computer and at its public address.</li>
        <li>Has you add a rule on your storage bucket so browsers can upload to it.</li>
        <li>Has you sign up and run a short test video.</li>
        <li>Tells you what to open, and how to stop, update, back up and uninstall it.</li>
      </ol>
      <DocHelp />
    </DocPage>
  );
}

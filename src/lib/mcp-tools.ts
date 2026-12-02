/** Every tool the takewon MCP server offers an AI app, grouped as the docs and the AI apps page show them. */
export const MCP_TOOLS: { group: string; items: [string, string][] }[] = [
  {
    group: "Look things up",
    items: [
      ["List automations", "Every automation in the team, on or off, and what starts it."],
      ["Describe an automation", "Its steps and settings."],
      ["List step types", "The steps an automation can use."],
      ["List uploads", "The team's recent uploads."],
      ["Check a run", "A run's steps, its finished files and anything waiting for review."],
      ["List runs", "Recent runs and how they went."],
      ["List approvals", "Work waiting for someone to decide."],
      ["List workflows", "Chains of automations and how each is reviewed."],
    ],
  },
  {
    group: "Make and change",
    items: [
      ["Create an automation", "Saves a new draft. Nothing runs until it is published."],
      ["Set up a follow-on automation", "A draft that starts when another automation finishes."],
      ["Change an automation", "Edits the draft."],
      ["Publish an automation", "Makes the draft the version that runs."],
      ["Switch an automation on or off", "Starts or stops it running by itself."],
      ["Set up a workflow", "Groups linked automations and sets their review."],
      ["Switch a workflow on or off", "Every automation in it at once."],
    ],
  },
  {
    group: "Run and review",
    items: [
      ["Start an automation", "On an upload or a link to a file."],
      ["Approve or send back", "Decides waiting work, with a reason when sending back."],
    ],
  },
  {
    group: "Storyboards",
    items: [
      ["List projects", "The team's projects, and whether each has a storyboard."],
      ["Read a storyboard", "Its script, and where each take stands."],
      ["Write a storyboard", "Plans a video from a script, line by line."],
      ["Storyboard from an upload", "Adds the lines said in a recording, retakes left out."],
      ["Match recorded takes", "Puts each recorded take on its line, the best take when a line was said twice."],
      ["Make the storyboard's video", "Joins the takes, in order, into one finished video."],
    ],
  },
  {
    group: "Carousels and help",
    items: [
      ["Draw a carousel", "Instagram slides and a LinkedIn PDF in your brand, from slides written as text."],
      ["Check a carousel", "Whether it is still drawing, and its files when done."],
      ["Ask takewon support", "Sends a question to the people who run takewon, after showing it to you."],
    ],
  },
];

/** How to connect each app, word for word as the docs give it. "the address" is the takewon MCP address. */
export const MCP_CONNECT: { app: string; steps: string[]; code?: (url: string) => string }[] = [
  {
    app: "Claude",
    steps: [
      "On the web or in the desktop app, open Settings, then Connectors, and choose Add custom connector.",
      "Name it takewon and paste the address.",
      "Choose Connect. takewon opens to sign in; pick the team and choose Allow.",
    ],
  },
  {
    app: "ChatGPT",
    steps: [
      "Open Settings, then Apps & Connectors, then Advanced settings, and switch on Developer mode.",
      "Choose Create, name it takewon, paste the address and pick OAuth.",
      "Sign in to takewon, pick the team and choose Allow. Turn it on in a chat.",
    ],
  },
  {
    app: "Cursor, VS Code, Claude Code and Others",
    steps: ["Add a remote MCP server with the address above.", "The app opens takewon to sign in."],
    code: (url) => `claude mcp add --transport http takewon ${url}`,
  },
  {
    app: "n8n",
    steps: [
      "In an AI Agent node, add the MCP Client Tool. Set Endpoint to the address above and Server Transport to HTTP Streamable.",
      "Set Authentication to MCP OAuth2 and make a new MCP OAuth2 API credential. Leave Register Client Automatically on and paste the address above into Server URL.",
      "Choose Connect my account, sign in to takewon, pick the team and choose Allow.",
    ],
  },
];

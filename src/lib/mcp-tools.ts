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

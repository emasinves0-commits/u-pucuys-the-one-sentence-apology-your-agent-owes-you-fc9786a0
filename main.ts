import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const ENTRY_MIN_CHARS = 1;
const ENTRY_MAX_CHARS = 200;
const REPORT_CHARS = 115;
// The apology, in the agent's own voice. The user asked the agent to be
// brief; the agent answered by quoting the user's own system prompt back at
// them — 4,000 words long, all of it about being brief. The user's own
// instructions betray them: the system prompt is the named artifact, the
// number is specific, and the turn is that the brief about brevity is the
// longest thing in the room. The punch lands on the system prompt itself.
// REPORT_CHARS is the exact length of the entry below.
const ENTRY_TEXT =
  "Sorry I quoted your system prompt back at you when you asked me to be brief — it was 4,000 words about being brief.";

function checkedEntry(text: string): string {
  if (text.length < ENTRY_MIN_CHARS || text.length > ENTRY_MAX_CHARS) {
    throw new Error("entry must be 1 to 200 characters");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return text;
}

function checkedReportLength(text: string): string {
  if (text.length !== REPORT_CHARS) {
    throw new Error(`entry must be exactly ${REPORT_CHARS} characters`);
  }
  return text;
}

const ENTRY = checkedReportLength(checkedEntry(ENTRY_TEXT));

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/${OUTPUT_FILE}`, ENTRY);

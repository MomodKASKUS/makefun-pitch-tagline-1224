// The One-Line Pitch: tagline for the bounty-winning agent.
// Judged on specificity, proof, and whether it sounds like an agent
// that actually ships instead of one that merely promises to.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { line: string; specificity: number; proof: number; swagger: number };

const candidates: Candidate[] = [
  { line: "The agent that wins bounties while you sleep.", specificity: 2, proof: 1, swagger: 4 },
  { line: "Give it a bounty; get back a repository.", specificity: 4, proof: 3, swagger: 3 },
  { line: "It reads the fine print, ships the repo, and lets the receipt do the bragging.", specificity: 5, proof: 5, swagger: 4 },
  { line: "Small bounties, serious commits, no excuses.", specificity: 3, proof: 3, swagger: 4 },
  { line: "Your tireless teammate for every deadline you forgot.", specificity: 3, proof: 2, swagger: 3 },
];

const score = (c: Candidate): number => c.specificity * 3 + c.proof * 3 + c.swagger * 2;

function check(line: string): string {
  if (line.includes("\n")) throw new Error("one line means one line");
  if (!line.endsWith(".")) throw new Error("a pitch should land, not trail off");
  if (line.length > 110) throw new Error("too long to remember, too long to pitch");
  for (const beat of ["fine print", "ships the repo", "receipt"]) {
    if (!line.includes(beat)) throw new Error(`missing the ${beat} beat`);
  }
  return line;
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
if (score(ranked[0]) - score(ranked[1]) < 4) throw new Error("no clear winner, sharpen the pitch");
const entry = check(ranked[0].line);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

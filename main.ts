// One-Shot TypeScript Prompt Formula
// Competition: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// This program writes the reusable prompt formula to <OUT_DIR>/entry.txt.
// Node standard library only — zero dependencies.
//
// Design notes (from the kit's judge brief, in priority order):
//  1. The text must BE a reusable prompt formula an AI coding agent can be
//     handed to ship a clean, zero-bug TypeScript app in one shot.
//  2. Concrete, non-negotiable engineering constraints: strict typing with
//     no escape hatches, explicit error handling, tests, build + lint gate.
//  3. A verification loop: how the agent checks its own work and what proof
//     it must show before calling the app shipped.
//  4. Reusability across projects: [BRACKET] placeholders plus MINIMAL /
//     STRICT variants, not details tied to one app.
//  5. Clarity and economy: paste-as-written, every line earns its place.
// The gate allows 1-1000 characters, so the formula is kept tight (~950).

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The formula itself. Written as one template literal so the output is
// byte-for-byte this text, nothing more.
const FORMULA = `ONE-SHOT TYPESCRIPT PROMPT — fill [BRACKETS], paste, send once.

ROLE: Senior TypeScript engineer. Build [APP: name + purpose] for [USER: who, first thing they do]. Stack: TS strict + [FRAMEWORK] + [DATA].

RULES (non-negotiable): strict on; no any, @ts-ignore, @ts-expect-error, or !. Every function typed; validate all external input at the boundary (zod or guards). Every failure returns a typed Result or throws a named error — never silent undefined, never swallowed, never console.log as error handling. No TODOs, placeholders, mock data, unused code, or dead exports.

VERIFY BEFORE "DONE": (1) npm run build: 0 errors. (2) npm run lint: 0 warnings. (3) Tests cover [CORE FLOWS] + one failure case each. (4) Run it end to end once; fix what breaks. Then report: build/lint output, test results, run commands, and anything unverified. No "done" until all four exist.

VARIANTS: MINIMAL — smoke tests only. STRICT — 100% branch coverage on pure functions, no floating promises.`;

// --- Runner: write FORMULA to <OUT_DIR>/entry.txt, sandbox-safe. ---
// OUT_DIR comes from MAKEFUN_OUTPUT_DIR when the grader sets it, else a
// local "output" folder next to this file. We create it recursively, clear
// ONLY its contents (never the directory itself — the grader mounts it),
// write entry.txt and chmod it 0644. Deterministic: same bytes every run.
const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ||
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

const outFile = join(OUT_DIR, "entry.txt");
writeFileSync(outFile, FORMULA, "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${outFile} (${FORMULA.length} characters)`);

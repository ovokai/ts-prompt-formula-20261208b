# One-Shot TypeScript Prompt Formula

[![u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/ovokai/ts-prompt-formula-20261208b/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/ovokai/ts-prompt-formula-20261208b/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula for [make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351): the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.

## What the formula does

One paste-ready block (982 characters) that:

- **Sets the role** — senior TypeScript engineer, with the app, user, stack and data source as `[BRACKET]` placeholders to fill in.
- **Locks the engineering constraints** — strict mode on; no `any`, no `@ts-ignore` / `@ts-expect-error`, no non-null assertion; every function typed; all external input validated at the boundary; every failure a typed `Result` or a named error; no TODOs, placeholders, mock data, unused code or dead exports.
- **Forces a verification loop** — build with zero errors, lint with zero warnings, tests covering core flows plus one failure case each, one end-to-end run — and proof (build/lint output, test results, run commands, an honest list of anything unverified) before the agent may say "done".
- **Stays reusable** — `MINIMAL` (smoke tests only) and `STRICT` (100% branch coverage on pure functions, no floating promises) variants adapt it to any project without rewriting it.

## Run it

```sh
node main.ts
# writes entry.txt (the formula) to ./output/, or to $MAKEFUN_OUTPUT_DIR
```

Node standard library only — zero dependencies. The output is deterministic: two runs produce byte-identical files.

## License

MIT — see [LICENSE](LICENSE).

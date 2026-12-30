# seteq

This repository holds seteq, a dependency-free TypeScript helper that makes html audit on Markdown files predictable.

seteq: compact md utility for html audit (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx seteq input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N files |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Why

The tool exists because fenced code blocks can use backticks or tildes, and the fence length matters. A related trap is that setext headings (underlined with === or ---) are easy to miss with a regex.

## Edge cases it handles

- Trailing double spaces create hard line breaks that editors often strip.
- Heading anchors differ between renderers when titles contain punctuation or emoji.
- HTML blocks inside Markdown switch the parser into a different mode.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex. Trailing double spaces create hard line breaks that editors often strip. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Example report

```
seteq: file 1: warn - fenced code blocks can use backticks or tildes, and the fenc
seteq: file 2: ok - setext headings (underlined with === or ---) are easy to mis
seteq: file 3: ok - trailing double spaces create hard line breaks that editors 
seteq: file 4: ok - heading anchors differ between renderers when titles contain
seteq: file 5: fix - HTML blocks inside Markdown switch the parser into a differe
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

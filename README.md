# boroh

boroh is a small TypeScript tool for heading sort on Markdown files: it reads input, reports what it finds, and exits with a clear status code.

boroh: compact md utility for heading sort (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx boroh input.md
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
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because fenced code blocks can use backticks or tildes, and the fence length matters. A related trap is that setext headings (underlined with === or ---) are easy to miss with a regex.

## Edge cases it handles

- CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.
- Trailing double spaces create hard line breaks that editors often strip.
- Heading anchors differ between renderers when titles contain punctuation or emoji.
- HTML blocks inside Markdown switch the parser into a different mode.

## FAQ

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Trailing double spaces create hard line breaks that editors often strip. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode.

## Example report

```
boroh: file 1: fix - fenced code blocks can use backticks or tildes, and the fenc
boroh: file 2: fix - setext headings (underlined with === or ---) are easy to mis
boroh: file 3: ok - CommonMark and GitHub Flavored Markdown disagree on some lis
boroh: file 4: ok - trailing double spaces create hard line breaks that editors 
boroh: file 5: warn - heading anchors differ between renderers when titles contain
boroh: file 6: warn - HTML blocks inside Markdown switch the parser into a differe
boroh: file 7: fix - fenced code blocks can use backticks or tildes, and the fenc
boroh: file 8: fix - setext headings (underlined with === or ---) are easy to mis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

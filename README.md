# zicum

This repository holds zicum, a dependency-free TypeScript helper that makes html sort on Markdown files predictable.

zicum: compact md utility for html sort (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx zicum input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N files |
| `--report json` | print findings as one JSON object per line |

## Why

Two details cause most bugs here. First, CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Second, heading anchors differ between renderers when titles contain punctuation or emoji.

## Edge cases it handles

- HTML blocks inside Markdown switch the parser into a different mode.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- Trailing double spaces create hard line breaks that editors often strip.
- Fenced code blocks can use backticks or tildes, and the fence length matters.

## FAQ

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Small pull requests with a test case are welcome.

## Background

CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Heading anchors differ between renderers when titles contain punctuation or emoji. HTML blocks inside Markdown switch the parser into a different mode. Setext headings (underlined with === or ---) are easy to miss with a regex. Trailing double spaces create hard line breaks that editors often strip. Fenced code blocks can use backticks or tildes, and the fence length matters.

## Example report

```
zicum: file 1: warn - CommonMark and GitHub Flavored Markdown disagree on some lis
zicum: file 2: fix - heading anchors differ between renderers when titles contain
zicum: file 3: warn - HTML blocks inside Markdown switch the parser into a differe
zicum: file 4: fix - setext headings (underlined with === or ---) are easy to mis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

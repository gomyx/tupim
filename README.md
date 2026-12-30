# naxaf

This repository holds naxaf, a dependency-free TypeScript helper that makes code diff on Markdown files predictable.

naxaf: compact md utility for code diff (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx naxaf input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N files |
| `--stdin` | read from standard input instead of a file |

## Why

Two details cause most bugs here. First, CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Second, setext headings (underlined with === or ---) are easy to miss with a regex.

## Edge cases it handles

- HTML blocks inside Markdown switch the parser into a different mode.
- Trailing double spaces create hard line breaks that editors often strip.
- Fenced code blocks can use backticks or tildes, and the fence length matters.

## FAQ

**Does it change my Markdown files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Small pull requests with a test case are welcome.

## Background

CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Setext headings (underlined with === or ---) are easy to miss with a regex. HTML blocks inside Markdown switch the parser into a different mode. Trailing double spaces create hard line breaks that editors often strip. Fenced code blocks can use backticks or tildes, and the fence length matters. Heading anchors differ between renderers when titles contain punctuation or emoji.

## Example report

```
naxaf: file 1: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
naxaf: file 2: ok - setext headings (underlined with === or ---) are easy to mis
naxaf: file 3: ok - HTML blocks inside Markdown switch the parser into a differe
naxaf: file 4: fix - trailing double spaces create hard line breaks that editors 
naxaf: file 5: warn - fenced code blocks can use backticks or tildes, and the fenc
naxaf: file 6: fix - heading anchors differ between renderers when titles contain
naxaf: file 7: ok - CommonMark and GitHub Flavored Markdown disagree on some lis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

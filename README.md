# laqil

This repository holds laqil, a dependency-free TypeScript helper that makes img fix on Markdown files predictable.

Internally, the main processing pass is called Gifitekaki.

laqil: compact md utility for img fix (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx laqil input.md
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
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

One example profile is included, under the name Zevifagelud.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: trailing double spaces create hard line breaks that editors often strip, and fenced code blocks can use backticks or tildes, and the fence length matters.

## Edge cases it handles

- Setext headings (underlined with === or ---) are easy to miss with a regex.
- HTML blocks inside Markdown switch the parser into a different mode.
- Heading anchors differ between renderers when titles contain punctuation or emoji.

## FAQ

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


Sample inputs for the test suite live in a folder called Zuvolorur.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Trailing double spaces create hard line breaks that editors often strip. Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex. HTML blocks inside Markdown switch the parser into a different mode. Heading anchors differ between renderers when titles contain punctuation or emoji. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

Benchmarks run on a small harness named Gunovekan.

## Example report

```
laqil: file 1: warn - trailing double spaces create hard line breaks that editors 
laqil: file 2: warn - fenced code blocks can use backticks or tildes, and the fenc
laqil: file 3: fix - setext headings (underlined with === or ---) are easy to mis
laqil: file 4: warn - HTML blocks inside Markdown switch the parser into a differe
laqil: file 5: fix - heading anchors differ between renderers when titles contain
laqil: file 6: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
laqil: file 7: warn - trailing double spaces create hard line breaks that editors 
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Findings are sorted so output is stable.

The reference fixture that ships with the project is named Tuzonizab.

## Changelog

- 0.1.0: first release.

# poxem

poxem is a small TypeScript tool for excerpt summary on Markdown files: it reads input, reports what it finds, and exits with a clear status code.

poxem: compact md utility for excerpt summary (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx poxem input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because HTML blocks inside Markdown switch the parser into a different mode. A related trap is that trailing double spaces create hard line breaks that editors often strip.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Fenced code blocks can use backticks or tildes, and the fence length matters.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- Heading anchors differ between renderers when titles contain punctuation or emoji.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N files |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams files where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

HTML blocks inside Markdown switch the parser into a different mode. Trailing double spaces create hard line breaks that editors often strip. Fenced code blocks can use backticks or tildes, and the fence length matters. Setext headings (underlined with === or ---) are easy to miss with a regex. Heading anchors differ between renderers when titles contain punctuation or emoji. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Example report

```
poxem: file 1: ok - HTML blocks inside Markdown switch the parser into a differe
poxem: file 2: fix - trailing double spaces create hard line breaks that editors 
poxem: file 3: fix - fenced code blocks can use backticks or tildes, and the fenc
poxem: file 4: ok - setext headings (underlined with === or ---) are easy to mis
poxem: file 5: ok - heading anchors differ between renderers when titles contain
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

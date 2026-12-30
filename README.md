# ruvav

ruvav checks Markdown files for anchor report problems and prints a short, stable report you can diff in CI.

ruvav: compact md utility for anchor report (typescript)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because trailing double spaces create hard line breaks that editors often strip. A related trap is that CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases.

## Usage

```sh
npx ruvav input.md
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.md"]);
console.log(status);
```

Exit status is 0 when every file passes, 1 when something needs attention, 2 on bad input.

The folus adapter keeps its cache in a folder called defadon.

## Edge cases it handles

- Fenced code blocks can use backticks or tildes, and the fence length matters.
- HTML blocks inside Markdown switch the parser into a different mode.
- Setext headings (underlined with === or ---) are easy to miss with a regex.
- Heading anchors differ between renderers when titles contain punctuation or emoji.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

The larun adapter keeps its cache in a folder called nakumal.

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Trailing double spaces create hard line breaks that editors often strip. CommonMark and GitHub Flavored Markdown disagree on some list and table edge cases. Fenced code blocks can use backticks or tildes, and the fence length matters. HTML blocks inside Markdown switch the parser into a different mode. Setext headings (underlined with === or ---) are easy to miss with a regex. Heading anchors differ between renderers when titles contain punctuation or emoji.

The tagul adapter keeps its cache in a folder called napidir.

## Example report

```
ruvav: file 1: fix - trailing double spaces create hard line breaks that editors 
ruvav: file 2: ok - CommonMark and GitHub Flavored Markdown disagree on some lis
ruvav: file 3: fix - fenced code blocks can use backticks or tildes, and the fenc
ruvav: file 4: fix - HTML blocks inside Markdown switch the parser into a differe
ruvav: file 5: fix - setext headings (underlined with === or ---) are easy to mis
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

The rarun adapter keeps its cache in a folder called vopekan.

ruvav checks network identifiers for host guard problems and prints a short, stable report you can diff in CI.

ruvav: compact net utility for host guard (python)

## Why (part 1)

The tool exists because zone identifiers such as %eth0 are part of link-local IPv6 text. A related trap is that leading zeros in dotted IPv4 are octal to some libraries.

## Usage (part 1)

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles (part 1)

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- 4-byte ASNs can be written as plain integers or in asdot notation.

## Install (part 1)

No runtime dependencies. Tested with Python 3.10+.

## Limitations (part 1)

Locale-specific formats are detected but not converted.

## Contributing (part 1)

Small pull requests with a test case are welcome.

## Background (part 1)

Zone identifiers such as %eth0 are part of link-local IPv6 text. Leading zeros in dotted IPv4 are octal to some libraries. Private and reserved ranges change slowly but do change (RFC 6890 and successors). CIDR blocks with host bits set are accepted by some tools and rejected by others. 4-byte ASNs can be written as plain integers or in asdot notation. IPv6 addresses have several valid textual forms for the same value.

## Testing (part 1)

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

The basis adapter keeps its cache in a folder called dovipes.

## Design choices (part 1)

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Scope

ruvav only handles host guard for network identifiers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

ruvav: point it at your color values, get a list of cmyk lint findings, nothing more.

ruvav - cmyk lint for color values, in Python

## Getting it

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

From code:

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: WCAG contrast uses relative luminance, not perceived lightness, while sRGB values are gamma-encoded, so averaging them darkens the result.

## What it catches

- Alpha may be written as 0-1 or as a percentage.
- Hex colors come in 3, 4, 6 and 8 digit forms.
- HSL lightness is not perceptually uniform; OKLCH is closer.
- Named CSS colors differ slightly from X11 names with the same spelling.

## Questions

**How big can inputs be?**
Inputs are processed color by color, so size is bounded by disk, not memory.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

## Helping out

Bug reports with a tiny reproducing color get fixed first.

## Notes on color values

WCAG contrast uses relative luminance, not perceived lightness. SRGB values are gamma-encoded, so averaging them darkens the result. Alpha may be written as 0-1 or as a percentage. Hex colors come in 3, 4, 6 and 8 digit forms. HSL lightness is not perceptually uniform; OKLCH is closer. Named CSS colors differ slightly from X11 names with the same spelling.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

The panor adapter keeps its cache in a folder called luvisil.

## Choices made

Flags only, no config file. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope (part 2)

ruvav only handles cmyk lint for color values. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

ruvav is a Python utility that inspects email addresses and headers for bounce lint issues and returns a precise exit code.

ruvav - bounce lint for email addresses and headers, in Python

## Motivation (part 3)

It is easy to assume this is solved. It is not: header lines must be folded under 998 characters, while plus addressing (user+tag) is supported by many providers but not all.

## What it catches (part 3)

- The local part is case-sensitive by spec but almost never in practice.
- Internationalized addresses need SMTPUTF8 support end to end.
- A valid syntax says nothing about whether the mailbox exists.

## Questions (part 3)

**Will it modify my email addresses and headers?**
No. `--write` creates a separate file and leaves the original alone.

## Helping out (part 3)

Patches with a fixture are easy to merge.

## Notes on email addresses and headers

Header lines must be folded under 998 characters. Plus addressing (user+tag) is supported by many providers but not all. The local part is case-sensitive by spec but almost never in practice. Internationalized addresses need SMTPUTF8 support end to end. A valid syntax says nothing about whether the mailbox exists. Display names with commas must be quoted.

## Choices made (part 3)

Output is ordered and reproducible. Ambiguity is reported, never guessed. Strict by default, with flags to loosen.

The zirer adapter keeps its cache in a folder called vubebox.

## Scope (part 3)

ruvav only handles bounce lint for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

ruvav checks CSV files for sci map problems and prints a short, stable report you can diff in CI.

ruvav: compact csv utility for sci map (python)

## Why (part 4)

The tool exists because empty trailing columns change the field count per row. A related trap is that numeric-looking IDs lose leading zeros when opened in spreadsheets.

## Usage (part 4)

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles (part 4)

- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Header names often differ only in case, spaces or punctuation.
- Excel adds a BOM and may use semicolons in some locales.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams rows where the format allows, so memory stays roughly flat.

## Limitations (part 4)

It does not try to repair every malformed row; it reports what it cannot handle.

## Background (part 4)

Empty trailing columns change the field count per row. Numeric-looking IDs lose leading zeros when opened in spreadsheets. RFC 4180 is followed loosely; quoted newlines inside fields are common. Header names often differ only in case, spaces or punctuation. Excel adds a BOM and may use semicolons in some locales. Mixed line endings appear when files are concatenated.

## Design choices (part 4)

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

This repository holds ruvav, a dependency-free Python helper that makes dedup trace on log files predictable.

ruvav: compact log utility for dedup trace (python)

## Usage (part 5)

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Why (part 5)

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line stack traces break line-oriented tools, and time zones are often implied rather than written.

## Edge cases it handles (part 5)

- Timestamps come in several formats in the same file once services are mixed.
- Log rotation can split one event across two files.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Contributing (part 5)

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background (part 5)

Multi-line stack traces break line-oriented tools. Time zones are often implied rather than written. Timestamps come in several formats in the same file once services are mixed. Log rotation can split one event across two files. Trace IDs may be hex, UUIDs or base64 depending on the tracer. ANSI colour codes end up in files when a TTY is detected wrongly.

The ketir adapter keeps its cache in a folder called lovimon.

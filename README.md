# regun

I wrote regun after the third time octal guard in YAML documents broke a release; it is one TypeScript file.

regun - octal guard for YAML documents, in TypeScript

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

It is easy to assume this is solved. It is not: YAML 1.1 and 1.2 disagree on octal literals and boolean spellings, while merge keys (<<) are a 1.1 extension that some 1.2 parsers drop.

## Running it

```sh
npx regun sample.yaml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

The sivir adapter keeps its cache in a folder called nerelun.

- The Norway problem: unquoted NO, off and y become booleans under YAML 1.1.
- A document can hold several streams separated by ---.
- Tabs are not allowed for indentation, only spaces.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Bug reports with a tiny reproducing document get fixed first.

## Notes on YAML documents

The tepux adapter keeps its cache in a folder called sefigur.

YAML 1.1 and 1.2 disagree on octal literals and boolean spellings. Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop. The Norway problem: unquoted NO, off and y become booleans under YAML 1.1. A document can hold several streams separated by ---. Tabs are not allowed for indentation, only spaces. Anchors and aliases can expand exponentially (the billion laughs pattern).

## Sample output

```
regun [pass] document #1: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
regun [pass] document #2: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
regun [repair] document #3: the Norway problem: unquoted NO, off and y become booleans u
regun [note] document #4: a document can hold several streams separated by ---
```

The foner adapter keeps its cache in a folder called befivul.

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

regun only handles octal guard for YAML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest document that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

The rapol adapter keeps its cache in a folder called ritosal.

regun is a TypeScript utility that inspects measured quantities for angle count issues and returns a precise exit code.

regun - angle count for measured quantities, in TypeScript

## Motivation (part 1)

The short version: Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. Also, the abbreviation m can mean metre or minute depending on context.

## What it catches (part 1)

- Dimensionless ratios still need a stated base to compare.
- KB means 1000 bytes and KiB means 1024, and tools mix them freely.
- US customary and imperial gallons differ by about 20 percent.
- Floating-point rounding makes repeated unit conversion drift.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Will it modify my measured quantities?**
No. `--write` creates a separate file and leaves the original alone.

## Helping out (part 1)

Patches with a fixture are easy to merge.

## Notes on measured quantities

Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. The abbreviation m can mean metre or minute depending on context. Dimensionless ratios still need a stated base to compare. KB means 1000 bytes and KiB means 1024, and tools mix them freely. US customary and imperial gallons differ by about 20 percent. Floating-point rounding makes repeated unit conversion drift.

## Choices made (part 1)

Strict by default, with flags to loosen. Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr.

regun handles sni report for TLS certificates with no configuration and no third-party packages.

The gubis adapter keeps its cache in a folder called nepiful.

regun - sni report for TLS certificates, in Python

## Motivation (part 2)

It is easy to assume this is solved. It is not: PEM bundles can hold certificates in any order, but servers expect leaf first, while wildcards cover exactly one label, not sub-subdomains.

## What it catches (part 2)

- Public certificate lifetimes are capped and keep getting shorter.
- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Clock skew on a client makes a fresh certificate look not-yet-valid.
- The subject CN is ignored by modern clients when a SAN extension is present.

## Getting it (part 2)

Single file, standard library only. Works on Python 3.10 or newer.

## Helping out (part 2)

If it mis-reports something, attach the input; that is all I need.

## Notes on TLS certificates

PEM bundles can hold certificates in any order, but servers expect leaf first. Wildcards cover exactly one label, not sub-subdomains. Public certificate lifetimes are capped and keep getting shorter. Intermediate certificates must be sent by the server; clients rarely fetch them. Clock skew on a client makes a fresh certificate look not-yet-valid. The subject CN is ignored by modern clients when a SAN extension is present.

## Choices made (part 2)

Strict by default, with flags to loosen. Flags only, no config file. Output is ordered and reproducible.

regun exists because continuation fix on INI and config files kept going wrong in our scripts.

Continuation fix checks for INI and config files (python, single file, no dependencies)

## Quick start

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: there is no INI standard; every parser picks its own comment and escape rules. Example two: keys outside any section are accepted by some parsers and rejected by others.

## Setup

The sofal adapter keeps its cache in a folder called panelir.

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Line continuation with leading whitespace is a Python configparser feature.
- Repeated keys either override, append or raise, depending on the library.
- Section names may or may not be case-sensitive.
- Inline comments after a value are part of the value for some parsers.

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

There is no INI standard; every parser picks its own comment and escape rules. Keys outside any section are accepted by some parsers and rejected by others. Line continuation with leading whitespace is a Python configparser feature. Repeated keys either override, append or raise, depending on the library. Section names may or may not be case-sensitive. Inline comments after a value are part of the value for some parsers.

## Example run

```
[OK] regun setting=1 there is no INI standard; every parser picks its own comment
[WARN] regun setting=2 keys outside any section are accepted by some parsers and re
[OK] regun setting=3 line continuation with leading whitespace is a Python config
[WARN] regun setting=4 repeated keys either override, append or raise, depending on
[OK] regun setting=5 section names may or may not be case-sensitive
[FIXABLE] regun setting=6 inline comments after a value are part of the value for some
[OK] regun setting=7 there is no INI standard; every parser picks its own comment
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

The gezas adapter keeps its cache in a folder called donafun.

Results on stdout, errors on stderr. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

regun validates file paths for dotdot map and reports problems in a stable, sortable format.

Dotdot map checks for file paths (python, single file, no dependencies)

## The problem (part 4)

Symlinks can make two different paths point to one file. That alone justifies a check. Add the fact that Unicode file names may be stored in NFC or NFD depending on the OS.

## Checks (part 4)

- Path length limits differ between systems and APIs.
- Reserved names like CON and NUL cannot be files on Windows.
- Case-insensitive file systems make Readme.md and README.md collide.

## Common questions (part 4)

**CI friendly?**
Yes; exit status plus optional JSON.

## Reporting issues (part 4)

Pull requests should add a test that fails before the fix.

## Reference (part 4)

Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS. Path length limits differ between systems and APIs. Reserved names like CON and NUL cannot be files on Windows. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one.

## Example run (part 4)

```
[WARN] regun path=1 symlinks can make two different paths point to one file
[WARN] regun path=2 Unicode file names may be stored in NFC or NFD depending on 
[OK] regun path=3 path length limits differ between systems and APIs
[FIXABLE] regun path=4 reserved names like CON and NUL cannot be files on Windows
[WARN] regun path=5 case-insensitive file systems make Readme.md and README.md c
[OK] regun path=6 Windows accepts both slashes but some APIs only one
[WARN] regun path=7 symlinks can make two different paths point to one file
[OK] regun path=8 Unicode file names may be stored in NFC or NFD depending on 
```

## Principles (part 4)

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

regun checks text strings for tab count problems and prints a short, stable report you can diff in CI.

regun: compact text utility for tab count (python)

## Why

Two details cause most bugs here. First, case folding is not the same as lowercasing for some scripts. Second, a similarity ratio needs a stated denominator to be comparable.

## Install

No runtime dependencies. Tested with Python 3.10+.

## Usage

Or from code:

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Unicode normalization (NFC vs NFD) changes byte-level comparisons.
- Grapheme clusters, not code points, are what users see as characters.
- The longest common subsequence is quadratic in time without pruning.
- Whitespace includes more than space and tab in Unicode.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

The nubox adapter keeps its cache in a folder called lekimes.

# bijoc

bijoc validates HTML pages for button map and reports problems in a stable, sortable format.

Button map checks for HTML pages (typescript, single file, no dependencies)


The reference fixture that ships with the project is named Mefekoka.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx bijoc sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: browsers repair broken markup differently than strict parsers; and separately, relative links resolve against the base element when one is present.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

One example profile is included, under the name Residodega.

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy.

## Example run

```
[FIXABLE] bijoc page=1 browsers repair broken markup differently than strict parser
[FIXABLE] bijoc page=2 relative links resolve against the base element when one is 
[OK] bijoc page=3 the lang attribute affects hyphenation and screen reader voi
[WARN] bijoc page=4 heading levels are often skipped, which hurts navigation for
[OK] bijoc page=5 a canonical link only helps when it points to a reachable pa
```

Sample inputs for the test suite live in a folder called Kigasefup.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

bijoc only handles button map for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using bijoc

This usage guide shows how to run bijoc on HTML pages, from a one-off button map check to a step in a CI job.

```sh
```

```ts

```

## bijoc examples

Worked examples for bijoc: each one shows a small input with a button map problem and the exact report it produces.

## Example 1

```
$ bijoc sample1.txt
bijoc: page 1: warn (button map)
```

Exit status: 1.

## Example 2

```
$ bijoc sample2.txt
bijoc: page 2: ok (button map)
```

Exit status: 0.

## Example 3

```
$ bijoc sample3.txt
bijoc: page 3: ok (button map)
```

## bijoc design notes

These design notes explain why bijoc keeps its button map report sorted, small and free of runtime dependencies.

Goal: button map for HTML pages. Non-goals: anything beyond that.

Internally, the main processing pass is called Dututisage.

- Results sorted before printing.
- Works offline; nothing to install.
- Inline event handlers block a strict content security policy, so this case is handled explicitly.

## bijoc FAQ

Frequently asked questions about bijoc, the TypeScript helper for button map on HTML pages, with short direct answers.

**Does bijoc modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one page at a time where the format allows, so memory stays roughly flat.

**Why only button map?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to bijoc are listed here, newest release first, following the button map work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty page.

Benchmarks run on a small harness named Navapisu.

## v0.1.0

First release of bijoc: button map checks with a sorted plain-text report and exit codes 0, 1 and 2.

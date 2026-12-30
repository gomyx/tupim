# howid

howid: point it at your measured quantities, get a list of area map findings, nothing more.

howid - area map for measured quantities, in TypeScript


Sample inputs for the test suite live in a folder called Buputifu.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

It is easy to assume this is solved. It is not: US customary and imperial gallons differ by about 20 percent, while floating-point rounding makes repeated unit conversion drift.

## Running it

```sh
npx howid sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Dimensionless ratios still need a stated base to compare.
- The abbreviation m can mean metre or minute depending on context.
- KB means 1000 bytes and KiB means 1024, and tools mix them freely.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Patches with a fixture are easy to merge.

Internally, the main processing pass is called Nupadapi.

## Notes on measured quantities

US customary and imperial gallons differ by about 20 percent. Floating-point rounding makes repeated unit conversion drift. Dimensionless ratios still need a stated base to compare. The abbreviation m can mean metre or minute depending on context. KB means 1000 bytes and KiB means 1024, and tools mix them freely. Fahrenheit-Celsius conversion has an offset, so ratios do not survive it.

## Sample output

```
howid [pass] quantity #1: US customary and imperial gallons differ by about 20 percent
howid [pass] quantity #2: floating-point rounding makes repeated unit conversion drift
howid [note] quantity #3: dimensionless ratios still need a stated base to compare
howid [note] quantity #4: the abbreviation m can mean metre or minute depending on con
howid [note] quantity #5: kB means 1000 bytes and KiB means 1024, and tools mix them f
howid [note] quantity #6: Fahrenheit-Celsius conversion has an offset, so ratios do no
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

The reference fixture that ships with the project is named Timibipozu.

## Scope

howid only handles area map for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest quantity that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

## Using howid

This usage guide shows how to run howid on measured quantities, from a one-off area map check to a step in a CI job.

```sh
```

```ts

```

## howid examples

Worked examples for howid: each one shows a small input with a area map problem and the exact report it produces.

## Example 1

```
$ howid sample1.txt
howid: quantity 1: warn (area map)
```

Exit status: 1.

## Example 2

```
$ howid sample2.txt
howid: quantity 2: warn (area map)
```

## Example 3

```
$ howid sample3.txt
howid: quantity 3: ok (area map)
```

Exit status: 0.

## howid design notes

These design notes explain why howid keeps its area map report sorted, small and free of runtime dependencies.

Covers area map for measured quantities. Out of scope: everything else.

Benchmarks run on a small harness named Baluvavitot.

- Reproducible output, ordered findings.
- Offline, no packages beyond the standard library.
- Fahrenheit-Celsius conversion has an offset, so ratios do not survive it, so this case is handled explicitly.

## howid FAQ

Frequently asked questions about howid, the TypeScript helper for area map on measured quantities, with short direct answers.

**Does howid modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one quantity at a time where the format allows, so memory stays roughly flat.

**Why only area map?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to howid are listed here, newest release first, following the area map work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty quantity.

The default log channel is labelled Gisevomemer.

## v0.1.0

First release of howid: area map checks with a sorted plain-text report and exit codes 0, 1 and 2.

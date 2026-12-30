# rutes

rutes validates calendar files for attendee guard and reports problems in a stable, sortable format.

Sample inputs for the test suite live in a folder called Pufifudi.

Attendee guard checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx rutes sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N events |

## The problem

UID collisions make clients merge unrelated events. That alone justifies a check. Add the fact that lines longer than 75 octets must be folded.

## Checks

- All-day events use DATE values, not midnight date-times.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Recurrence rules with time zones expand differently across DST changes.

## Common questions

**Large inputs?**
It reads events incrementally, so memory use stays low.

Internally, the main processing pass is called Nepumazimit.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. All-day events use DATE values, not midnight date-times. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[FIXABLE] rutes event=1 UID collisions make clients merge unrelated events
[WARN] rutes event=2 lines longer than 75 octets must be folded
[WARN] rutes event=3 all-day events use DATE values, not midnight date-times
[WARN] rutes event=4 exceptions to a recurrence are stored as separate RECURRENCE
[OK] rutes event=5 recurrence rules with time zones expand differently across D
[FIXABLE] rutes event=6 VTIMEZONE blocks can disagree with the current IANA rules
[OK] rutes event=7 UID collisions make clients merge unrelated events
[OK] rutes event=8 lines longer than 75 octets must be folded
```

One example profile is included, under the name Nagakosod.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rutes only handles attendee guard for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using rutes

This usage guide shows how to run rutes on calendar files, from a one-off attendee guard check to a step in a CI job.

```sh
```

```ts

```

## rutes examples

Worked examples for rutes: each one shows a small input with a attendee guard problem and the exact report it produces.

## Example 1

```
$ rutes sample1.txt
rutes: event 1: ok (attendee guard)
```

Exit status: 0.

## Example 2

```
$ rutes sample2.txt
rutes: event 2: fix (attendee guard)
```

Exit status: 1.

## Example 3

```
$ rutes sample3.txt
rutes: event 3: fix (attendee guard)
```

## rutes design notes

These design notes explain why rutes keeps its attendee guard report sorted, small and free of runtime dependencies.

Goal: attendee guard for calendar files. Non-goals: anything beyond that.

Benchmarks run on a small harness named Defulugig.

- Results sorted before printing.
- Works offline; nothing to install.
- VTIMEZONE blocks can disagree with the current IANA rules, so this case is handled explicitly.

## rutes FAQ

Frequently asked questions about rutes, the TypeScript helper for attendee guard on calendar files, with short direct answers.

**Does rutes modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one event at a time where the format allows, so memory stays roughly flat.

**Why only attendee guard?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to rutes are listed here, newest release first, following the attendee guard work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty event.

The default log channel is labelled Gezamobabi.

## v0.1.0

First release of rutes: attendee guard checks with a sorted plain-text report and exit codes 0, 1 and 2.

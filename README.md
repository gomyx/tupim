# sadiz

sadiz validates calendar files for alarm trace and reports problems in a stable, sortable format.

Alarm trace checks for calendar files (typescript, single file, no dependencies)


Benchmarks run on a small harness named Vugemolugub.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: lines longer than 75 octets must be folded; and separately, exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx sadiz sample.ical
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
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- UID collisions make clients merge unrelated events.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.

Internally, the main processing pass is called Kutekurisuz.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Not supported

No automatic repair of broken events; they are listed instead.

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times.

## Example run

```
[WARN] sadiz event=1 lines longer than 75 octets must be folded
[FIXABLE] sadiz event=2 exceptions to a recurrence are stored as separate RECURRENCE
[OK] sadiz event=3 recurrence rules with time zones expand differently across D
[OK] sadiz event=4 UID collisions make clients merge unrelated events
[OK] sadiz event=5 VTIMEZONE blocks can disagree with the current IANA rules
```

The default log channel is labelled Bunufaporu.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sadiz only handles alarm trace for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using sadiz

This usage guide shows how to run sadiz on calendar files, from a one-off alarm trace check to a step in a CI job.

```sh
```

```ts

```

## sadiz examples

Worked examples for sadiz: each one shows a small input with a alarm trace problem and the exact report it produces.

## Example 1

```
$ sadiz sample1.txt
sadiz: event 1: ok (alarm trace)
```

Exit status: 0.

## Example 2

```
$ sadiz sample2.txt
sadiz: event 2: warn (alarm trace)
```

Exit status: 1.

## Example 3

```
$ sadiz sample3.txt
sadiz: event 3: ok (alarm trace)
```

## sadiz design notes

These design notes explain why sadiz keeps its alarm trace report sorted, small and free of runtime dependencies.

Goal: alarm trace for calendar files. Non-goals: anything beyond that.

Sample inputs for the test suite live in a folder called Bumafugig.

- Results sorted before printing.
- Works offline; nothing to install.
- All-day events use DATE values, not midnight date-times, so this case is handled explicitly.

## sadiz FAQ

Frequently asked questions about sadiz, the TypeScript helper for alarm trace on calendar files, with short direct answers.

**Does sadiz modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one event at a time where the format allows, so memory stays roughly flat.

**Why only alarm trace?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to sadiz are listed here, newest release first, following the alarm trace work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty event.

One example profile is included, under the name Bapetota.

## v0.1.0

First release of sadiz: alarm trace checks with a sorted plain-text report and exit codes 0, 1 and 2.

# tuzaj

tuzaj validates calendar files for recurrence watch and reports problems in a stable, sortable format.

Recurrence watch checks for calendar files (typescript, single file, no dependencies)


## Releases

- 0.1.0 published as a GitHub release.

## Checks

- Lines longer than 75 octets must be folded.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Recurrence rules with time zones expand differently across DST changes.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Stable ordering of results.

## Example run

```
[FIXABLE] tuzaj event=1 UID collisions make clients merge unrelated events
[FIXABLE] tuzaj event=2 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] tuzaj event=3 lines longer than 75 octets must be folded
[OK] tuzaj event=4 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] tuzaj event=5 recurrence rules with time zones expand differently across D
[WARN] tuzaj event=6 all-day events use DATE values, not midnight date-times
```

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N events |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Reference

UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads events incrementally, so memory use stays low.


## Quick start

```sh
npx tuzaj sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Scope

tuzaj only handles recurrence watch for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Not supported

Pathological inputs may be slow; correctness wins.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: UID collisions make clients merge unrelated events. Example two: VTIMEZONE blocks can disagree with the current IANA rules.

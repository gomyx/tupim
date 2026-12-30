# tidec

tidec validates calendar files for ics fix and reports problems in a stable, sortable format.

Ics fix checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: UID collisions make clients merge unrelated events. Example two: recurrence rules with time zones expand differently across DST changes.

## Quick start

```sh
npx tidec sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Lines longer than 75 octets must be folded.
- VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times.

## Example run

```
[OK] tidec event=1 UID collisions make clients merge unrelated events
[FIXABLE] tidec event=2 recurrence rules with time zones expand differently across D
[FIXABLE] tidec event=3 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] tidec event=4 lines longer than 75 octets must be folded
[OK] tidec event=5 VTIMEZONE blocks can disagree with the current IANA rules
[OK] tidec event=6 all-day events use DATE values, not midnight date-times
[WARN] tidec event=7 UID collisions make clients merge unrelated events
[FIXABLE] tidec event=8 recurrence rules with time zones expand differently across D
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tidec only handles ics fix for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

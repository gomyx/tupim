# xefam

Use xefam when you want rdate guard on calendar files to fail loudly in CI instead of quietly in production.

Rdate guard checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: exceptions to a recurrence are stored as separate RECURRENCE-ID events; and separately, VTIMEZONE blocks can disagree with the current IANA rules.

## Quick start

```sh
npx xefam sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- UID collisions make clients merge unrelated events.
- Recurrence rules with time zones expand differently across DST changes.
- All-day events use DATE values, not midnight date-times.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times. Lines longer than 75 octets must be folded.

## Example run

```
[FIXABLE] xefam event=1 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] xefam event=2 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] xefam event=3 UID collisions make clients merge unrelated events
[FIXABLE] xefam event=4 recurrence rules with time zones expand differently across D
[OK] xefam event=5 all-day events use DATE values, not midnight date-times
[WARN] xefam event=6 lines longer than 75 octets must be folded
[OK] xefam event=7 exceptions to a recurrence are stored as separate RECURRENCE
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xefam only handles rdate guard for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

# vorex

Use vorex when you want alarm guard on calendar files to fail loudly in CI instead of quietly in production.

Alarm guard checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx vorex sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N events |

## The problem

What goes wrong in practice: all-day events use DATE values, not midnight date-times; and separately, lines longer than 75 octets must be folded.

## Checks

- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- VTIMEZONE blocks can disagree with the current IANA rules.
- UID collisions make clients merge unrelated events.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads events incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

All-day events use DATE values, not midnight date-times. Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes.

## Example run

```
[WARN] vorex event=1 all-day events use DATE values, not midnight date-times
[WARN] vorex event=2 lines longer than 75 octets must be folded
[OK] vorex event=3 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] vorex event=4 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] vorex event=5 UID collisions make clients merge unrelated events
[OK] vorex event=6 recurrence rules with time zones expand differently across D
[WARN] vorex event=7 all-day events use DATE values, not midnight date-times
[WARN] vorex event=8 lines longer than 75 octets must be folded
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vorex only handles alarm guard for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

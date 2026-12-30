# dazod

dazod exists because vtimezone lint on calendar files kept going wrong in our scripts.

Vtimezone lint checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx dazod sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: lines longer than 75 octets must be folded. Example two: VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N events |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads events incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes.

## Example run

```
[WARN] dazod event=1 lines longer than 75 octets must be folded
[FIXABLE] dazod event=2 VTIMEZONE blocks can disagree with the current IANA rules
[OK] dazod event=3 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] dazod event=4 all-day events use DATE values, not midnight date-times
[WARN] dazod event=5 UID collisions make clients merge unrelated events
[FIXABLE] dazod event=6 recurrence rules with time zones expand differently across D
[FIXABLE] dazod event=7 lines longer than 75 octets must be folded
[WARN] dazod event=8 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] dazod event=9 exceptions to a recurrence are stored as separate RECURRENCE
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

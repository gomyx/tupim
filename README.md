# meric

meric exists because all trace on calendar files kept going wrong in our scripts.

All trace checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

UID collisions make clients merge unrelated events. That alone justifies a check. Add the fact that VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx meric sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N events |
| `--from-stdin` | take input on standard input |

## Checks

- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Lines longer than 75 octets must be folded.
- Recurrence rules with time zones expand differently across DST changes.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times.

## Example run

```
[FIXABLE] meric event=1 UID collisions make clients merge unrelated events
[OK] meric event=2 VTIMEZONE blocks can disagree with the current IANA rules
[OK] meric event=3 exceptions to a recurrence are stored as separate RECURRENCE
[OK] meric event=4 lines longer than 75 octets must be folded
[WARN] meric event=5 recurrence rules with time zones expand differently across D
[OK] meric event=6 all-day events use DATE values, not midnight date-times
[FIXABLE] meric event=7 UID collisions make clients merge unrelated events
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

meric only handles all trace for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

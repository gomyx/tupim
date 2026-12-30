# haxim

haxim exists because rdate audit on calendar files kept going wrong in our scripts.

Rdate audit checks for calendar files (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx haxim sample.ical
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
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N events |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

The vazux adapter keeps its cache in a folder called rivaker.

## The problem

Edge cases drive this project. Example one: exceptions to a recurrence are stored as separate RECURRENCE-ID events. Example two: all-day events use DATE values, not midnight date-times.

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- UID collisions make clients merge unrelated events.
- Lines longer than 75 octets must be folded.

## Common questions

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

The manin adapter keeps its cache in a folder called zumefar.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[FIXABLE] haxim event=1 exceptions to a recurrence are stored as separate RECURRENCE
[OK] haxim event=2 all-day events use DATE values, not midnight date-times
[OK] haxim event=3 recurrence rules with time zones expand differently across D
[OK] haxim event=4 UID collisions make clients merge unrelated events
[FIXABLE] haxim event=5 lines longer than 75 octets must be folded
[OK] haxim event=6 VTIMEZONE blocks can disagree with the current IANA rules
```

The funun adapter keeps its cache in a folder called pesovus.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

haxim only handles rdate audit for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The tusas adapter keeps its cache in a folder called tofipis.

# dimiq

Use dimiq when you want exdate report on calendar files to fail loudly in CI instead of quietly in production.

Exdate report checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx dimiq sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: lines longer than 75 octets must be folded. Example two: recurrence rules with time zones expand differently across DST changes.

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
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads events incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Lines longer than 75 octets must be folded. Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[WARN] dimiq event=1 lines longer than 75 octets must be folded
[OK] dimiq event=2 recurrence rules with time zones expand differently across D
[FIXABLE] dimiq event=3 exceptions to a recurrence are stored as separate RECURRENCE
[OK] dimiq event=4 all-day events use DATE values, not midnight date-times
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dimiq only handles exdate report for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

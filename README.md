# nofem

nofem exists because ics score on calendar files kept going wrong in our scripts.

Ics score checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx nofem sample.ical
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
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## The problem

Edge cases drive this project. Example one: exceptions to a recurrence are stored as separate RECURRENCE-ID events. Example two: lines longer than 75 octets must be folded.

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- UID collisions make clients merge unrelated events.
- Recurrence rules with time zones expand differently across DST changes.

## Common questions

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads events incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times.

## Example run

```
[WARN] nofem event=1 exceptions to a recurrence are stored as separate RECURRENCE
[OK] nofem event=2 lines longer than 75 octets must be folded
[FIXABLE] nofem event=3 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] nofem event=4 UID collisions make clients merge unrelated events
[OK] nofem event=5 recurrence rules with time zones expand differently across D
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nofem only handles ics score for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

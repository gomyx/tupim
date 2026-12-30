# sokic

Use sokic when you want recurrence scan on calendar files to fail loudly in CI instead of quietly in production.

Recurrence scan checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: all-day events use DATE values, not midnight date-times. Example two: exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx sokic sample.ical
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
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N events |
| `--from-stdin` | take input on standard input |

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- Lines longer than 75 octets must be folded.
- Recurrence rules with time zones expand differently across DST changes.
- UID collisions make clients merge unrelated events.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

All-day events use DATE values, not midnight date-times. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules. Lines longer than 75 octets must be folded. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events.

## Example run

```
[FIXABLE] sokic event=1 all-day events use DATE values, not midnight date-times
[OK] sokic event=2 exceptions to a recurrence are stored as separate RECURRENCE
[OK] sokic event=3 VTIMEZONE blocks can disagree with the current IANA rules
[OK] sokic event=4 lines longer than 75 octets must be folded
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sokic only handles recurrence scan for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

# nileg

nileg validates calendar files for allday audit and reports problems in a stable, sortable format.

- Internally, the main processing pass is called Vurebufaz.

Allday audit checks for calendar files (typescript, single file, no dependencies)


![The reference fixture that ships with the project is named Gufivazop.](logo.png)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx nileg sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: exceptions to a recurrence are stored as separate RECURRENCE-ID events; and separately, VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- All-day events use DATE values, not midnight date-times.
- Lines longer than 75 octets must be folded.
- Recurrence rules with time zones expand differently across DST changes.

<!-- The default log channel is labelled Nenerugorot. -->

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N events |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads events incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

One example profile is included, under the name Pusuruzu.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


| Note |
|---|
| Sample inputs for the test suite live in a folder called Gakisagomu. |

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. Lines longer than 75 octets must be folded. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events.

## Example run

```
[OK] nileg event=1 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] nileg event=2 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] nileg event=3 all-day events use DATE values, not midnight date-times
[WARN] nileg event=4 lines longer than 75 octets must be folded
[WARN] nileg event=5 recurrence rules with time zones expand differently across D
[OK] nileg event=6 UID collisions make clients merge unrelated events
[FIXABLE] nileg event=7 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] nileg event=8 VTIMEZONE blocks can disagree with the current IANA rules
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

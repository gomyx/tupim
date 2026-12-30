# cigos

Use cigos when you want tzid map on calendar files to fail loudly in CI instead of quietly in production.

Tzid map checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: recurrence rules with time zones expand differently across DST changes; and separately, VTIMEZONE blocks can disagree with the current IANA rules.

## Quick start

```sh
npx cigos sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Lines longer than 75 octets must be folded.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N events |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Recurrence rules with time zones expand differently across DST changes. VTIMEZONE blocks can disagree with the current IANA rules. Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events.

## Example run

```
[FIXABLE] cigos event=1 recurrence rules with time zones expand differently across D
[WARN] cigos event=2 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] cigos event=3 lines longer than 75 octets must be folded
[WARN] cigos event=4 exceptions to a recurrence are stored as separate RECURRENCE
[OK] cigos event=5 all-day events use DATE values, not midnight date-times
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cigos only handles tzid map for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest event that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

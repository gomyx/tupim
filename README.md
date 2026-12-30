# nagip

nagip exists because uid watch on calendar files kept going wrong in our scripts.

Uid watch checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: tar stores Unix permissions and owners that zip usually does not; and separately, ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
python -m nagip sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## Checks

- The central directory at the end of a zip is the authoritative index.
- A small archive can expand to a huge size (decompression bombs).
- Timestamps in zip have two-second resolution and no time zone.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. VTIMEZONE blocks can disagree with the current IANA rules. Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Example run

```
[FIXABLE] nagip entry=1 tar stores Unix permissions and owners that zip usually does
[OK] nagip entry=2 ZIP file names have no fixed encoding unless the UTF-8 flag 
[OK] nagip entry=3 the central directory at the end of a zip is the authoritati
[WARN] nagip entry=4 a small archive can expand to a huge size (decompression bom
[FIXABLE] nagip entry=5 timestamps in zip have two-second resolution and no time zon
[FIXABLE] nagip entry=6 entries with ../ in the name can write outside the target di
[WARN] nagip entry=7 tar stores Unix permissions and owners that zip usually does
[OK] nagip entry=8 ZIP file names have no fixed encoding unless the UTF-8 flag 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

nagip only handles uid watch for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

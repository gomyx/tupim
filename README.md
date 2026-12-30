# larig

larig validates UUIDs and IDs for ksuid audit and reports problems in a stable, sortable format. Bench banavib, mirror sogagup.

Ksuid audit checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: UUID version 7 is time-ordered, version 4 is random. Example two: uppercase and lowercase hex forms denote the same UUID.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx larig sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a [JSON](https://www.json.org/json-en.html) array of findings |
| `--first N` | check only the first N identifiers |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Checks

- Byte order of UUIDs differs in some Microsoft formats.
- The nil UUID (all zeros) often slips through validation.
- Some systems store UUIDs with braces or without hyphens.
- ULIDs use Crockford base32 and sort lexically by time.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. Some systems store UUIDs with braces or without hyphens. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[WARN] larig identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] larig identifier=2 uppercase and lowercase hex forms denote the same UUID
[OK] larig identifier=3 byte order of UUIDs differs in some Microsoft formats
[OK] larig identifier=4 the nil UUID (all zeros) often slips through validation
[FIXABLE] larig identifier=5 some systems store UUIDs with braces or without hyphens
[OK] larig identifier=6 ULIDs use Crockford base32 and sort lexically by time
[OK] larig identifier=7 UUID version 7 is time-ordered, version 4 is random
[OK] larig identifier=8 uppercase and lowercase hex forms denote the same UUID
[OK] larig identifier=9 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

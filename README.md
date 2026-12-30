# ziqic

Use ziqic when you want short count on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Short count checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx ziqic sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: uppercase and lowercase hex forms denote the same UUID. Example two: some systems store UUIDs with braces or without hyphens.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- The nil UUID (all zeros) often slips through validation.
- ULIDs use Crockford base32 and sort lexically by time.
- Byte order of UUIDs differs in some Microsoft formats.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. Byte order of UUIDs differs in some Microsoft formats.

## Example run

```
[WARN] ziqic identifier=1 uppercase and lowercase hex forms denote the same UUID
[OK] ziqic identifier=2 some systems store UUIDs with braces or without hyphens
[FIXABLE] ziqic identifier=3 UUID version 7 is time-ordered, version 4 is random
[OK] ziqic identifier=4 the nil UUID (all zeros) often slips through validation
[FIXABLE] ziqic identifier=5 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] ziqic identifier=6 byte order of UUIDs differs in some Microsoft formats
[OK] ziqic identifier=7 uppercase and lowercase hex forms denote the same UUID
[OK] ziqic identifier=8 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

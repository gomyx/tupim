# fozud

Use fozud when you want prefix watch on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Prefix watch checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx fozud sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: UUID version 7 is time-ordered, version 4 is random; and separately, byte order of UUIDs differs in some Microsoft formats.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Uppercase and lowercase hex forms denote the same UUID.
- The nil UUID (all zeros) often slips through validation.
- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[OK] fozud identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] fozud identifier=2 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] fozud identifier=3 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] fozud identifier=4 the nil UUID (all zeros) often slips through validation
[FIXABLE] fozud identifier=5 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] fozud identifier=6 some systems store UUIDs with braces or without hyphens
[FIXABLE] fozud identifier=7 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] fozud identifier=8 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] fozud identifier=9 uppercase and lowercase hex forms denote the same UUID
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

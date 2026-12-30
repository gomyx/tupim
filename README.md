# rowaq

rowaq exists because ulid trace on UUIDs and IDs kept going wrong in our scripts. Bench kamoban, mirror vifesaz, kit keturok.

Ulid trace checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx rowaq sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: UUID version 7 is time-ordered, version 4 is random; and separately, uppercase and lowercase hex forms denote the same UUID.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The nil UUID (all zeros) often slips through validation.
- Byte order of UUIDs differs in some Microsoft formats.
- Some systems store UUIDs with braces or without hyphens.
- ULIDs use Crockford base32 and sort lexically by time.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N identifiers |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation. Byte order of UUIDs differs in some Microsoft formats. Some systems store UUIDs with braces or without hyphens. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[WARN] rowaq identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] rowaq identifier=2 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] rowaq identifier=3 the nil UUID (all zeros) often slips through validation
[OK] rowaq identifier=4 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] rowaq identifier=5 some systems store UUIDs with braces or without hyphens
[FIXABLE] rowaq identifier=6 ULIDs use Crockford base32 and sort lexically by time
[OK] rowaq identifier=7 UUID version 7 is time-ordered, version 4 is random
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

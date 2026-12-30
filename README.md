# lozif

lozif validates UUIDs and IDs for ksuid fix and reports problems in a stable, sortable format.

Ksuid fix checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx lozif sample.uuid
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
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |
| `--no-output` | only the exit status matters |

## The problem

Edge cases drive this project. Example one: ULIDs use Crockford base32 and sort lexically by time. Example two: UUID version 7 is time-ordered, version 4 is random.

## Checks

- Byte order of UUIDs differs in some Microsoft formats.
- Some systems store UUIDs with braces or without hyphens.
- Uppercase and lowercase hex forms denote the same UUID.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ULIDs use Crockford base32 and sort lexically by time. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation.

## Example run

```
[FIXABLE] lozif identifier=1 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] lozif identifier=2 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] lozif identifier=3 byte order of UUIDs differs in some Microsoft formats
[WARN] lozif identifier=4 some systems store UUIDs with braces or without hyphens
[OK] lozif identifier=5 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] lozif identifier=6 the nil UUID (all zeros) often slips through validation
[OK] lozif identifier=7 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lozif only handles ksuid fix for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

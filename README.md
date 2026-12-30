# wuqeg

Use wuqeg when you want case trace on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Case trace checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx wuqeg sample.uuid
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
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |

## The problem

Edge cases drive this project. Example one: UUID version 7 is time-ordered, version 4 is random. Example two: ULIDs use Crockford base32 and sort lexically by time.

## Checks

- The nil UUID (all zeros) often slips through validation.
- Uppercase and lowercase hex forms denote the same UUID.
- Byte order of UUIDs differs in some Microsoft formats.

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

Open an issue with the smallest identifier that shows the problem.

## Reference

UUID version 7 is time-ordered, version 4 is random. ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[OK] wuqeg identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] wuqeg identifier=2 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] wuqeg identifier=3 the nil UUID (all zeros) often slips through validation
[FIXABLE] wuqeg identifier=4 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] wuqeg identifier=5 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] wuqeg identifier=6 some systems store UUIDs with braces or without hyphens
[WARN] wuqeg identifier=7 UUID version 7 is time-ordered, version 4 is random
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wuqeg only handles case trace for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

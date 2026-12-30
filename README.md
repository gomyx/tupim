# cexij

cexij exists because collision watch on UUIDs and IDs kept going wrong in our scripts.

Collision watch checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx cexij sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |

## The problem

Some systems store UUIDs with braces or without hyphens. That alone justifies a check. Add the fact that UUID version 7 is time-ordered, version 4 is random.

## Checks

- Byte order of UUIDs differs in some Microsoft formats.
- Uppercase and lowercase hex forms denote the same UUID.
- ULIDs use Crockford base32 and sort lexically by time.
- The nil UUID (all zeros) often slips through validation.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation.

## Example run

```
[OK] cexij identifier=1 some systems store UUIDs with braces or without hyphens
[FIXABLE] cexij identifier=2 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] cexij identifier=3 byte order of UUIDs differs in some Microsoft formats
[WARN] cexij identifier=4 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] cexij identifier=5 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cexij only handles collision watch for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

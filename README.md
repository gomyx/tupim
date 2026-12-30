# wofaw

Use wofaw when you want ksuid scan on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Ksuid scan checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: the nil UUID (all zeros) often slips through validation. Example two: ULIDs use Crockford base32 and sort lexically by time.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx wofaw sample.uuid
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Checks

- Byte order of UUIDs differs in some Microsoft formats.
- UUID version 7 is time-ordered, version 4 is random.
- Uppercase and lowercase hex forms denote the same UUID.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[OK] wofaw identifier=1 the nil UUID (all zeros) often slips through validation
[WARN] wofaw identifier=2 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] wofaw identifier=3 byte order of UUIDs differs in some Microsoft formats
[WARN] wofaw identifier=4 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] wofaw identifier=5 uppercase and lowercase hex forms denote the same UUID
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wofaw only handles ksuid scan for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

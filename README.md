# xelag

xelag validates UUIDs and IDs for sortable sort and reports problems in a stable, sortable format.

Sortable sort checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: the nil UUID (all zeros) often slips through validation; and separately, uppercase and lowercase hex forms denote the same UUID.

## Quick start

```sh
npx xelag sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.
- Byte order of UUIDs differs in some Microsoft formats.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

The nil UUID (all zeros) often slips through validation. Uppercase and lowercase hex forms denote the same UUID. UUID version 7 is time-ordered, version 4 is random. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats.

## Example run

```
[FIXABLE] xelag identifier=1 the nil UUID (all zeros) often slips through validation
[FIXABLE] xelag identifier=2 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] xelag identifier=3 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] xelag identifier=4 ULIDs use Crockford base32 and sort lexically by time
[OK] xelag identifier=5 some systems store UUIDs with braces or without hyphens
[FIXABLE] xelag identifier=6 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xelag only handles sortable sort for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest identifier that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

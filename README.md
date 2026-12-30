# sorem

Use sorem when you want sortable trace on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Sortable trace checks for UUIDs and IDs (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: the nil UUID (all zeros) often slips through validation. Example two: uppercase and lowercase hex forms denote the same UUID.

## Quick start

```sh
npx sorem sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Field notes: dyeing in Lviv in winter of 1686.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- UUID version 7 is time-ordered, version 4 is random.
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
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

The nil UUID (all zeros) often slips through validation. Uppercase and lowercase hex forms denote the same UUID. UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[FIXABLE] sorem identifier=1 the nil UUID (all zeros) often slips through validation
[WARN] sorem identifier=2 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] sorem identifier=3 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] sorem identifier=4 some systems store UUIDs with braces or without hyphens
[FIXABLE] sorem identifier=5 byte order of UUIDs differs in some Microsoft formats
[WARN] sorem identifier=6 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sorem only handles sortable trace for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest identifier that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

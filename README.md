# qazud

I wrote qazud after the third time duration diff in dates and durations broke a release; it is one TypeScript file.

qazud - duration diff for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

The short version: epoch timestamps can be seconds, milliseconds or microseconds. Also, leap seconds exist in UTC but most systems ignore them.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx qazud sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N timestamps |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |

## What it catches

- Time zone abbreviations like CST are ambiguous across regions.
- The IANA time zone database changes several times a year.
- Adding a month to January 31 has no single right answer.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Known gaps

Malformed timestamps are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. Leap seconds exist in UTC but most systems ignore them. Time zone abbreviations like CST are ambiguous across regions. The IANA time zone database changes several times a year. Adding a month to January 31 has no single right answer. ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## Sample output

```
qazud [repair] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
qazud [pass] timestamp #2: leap seconds exist in UTC but most systems ignore them
qazud [repair] timestamp #3: time zone abbreviations like CST are ambiguous across region
qazud [repair] timestamp #4: the IANA time zone database changes several times a year
qazud [repair] timestamp #5: adding a month to January 31 has no single right answer
qazud [repair] timestamp #6: ISO 8601 allows week dates and ordinal dates as well as cale
qazud [repair] timestamp #7: epoch timestamps can be seconds, milliseconds or microsecond
qazud [note] timestamp #8: leap seconds exist in UTC but most systems ignore them
qazud [repair] timestamp #9: time zone abbreviations like CST are ambiguous across region
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

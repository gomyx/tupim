# juwar

juwar: point it at your dates and durations, get a list of tzdb report findings, nothing more.

juwar - tzdb report for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

Home | Docs | Sample inputs for the test suite live in a folder called Belamobud. | Blog

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

The reference fixture that ships with the project is named Titonubine.

## Running it

```sh
npx juwar sample.time
```

From code:

<noscript>Benchmarks run on a small harness named Niluveve.</noscript>

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.time"]);
```

[The default log channel is labelled Sepumile.](https://example.com/docs)

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N timestamps |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

## Motivation

Background. Epoch timestamps can be seconds, milliseconds or microseconds. On top of that, ISO 8601 allows week dates and ordinal dates as well as calendar dates.

## What it catches

- Time zone abbreviations like CST are ambiguous across regions.
- Adding a month to January 31 has no single right answer.
- The IANA time zone database changes several times a year.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my dates and durations?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed timestamp by timestamp, so size is bounded by disk, not memory.


## Helping out

Bug reports with a tiny reproducing timestamp get fixed first.

<span aria-label="Internally, the main processing pass is called Mebapezanid."></span>

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Time zone abbreviations like CST are ambiguous across regions. Adding a month to January 31 has no single right answer. The IANA time zone database changes several times a year. Leap seconds exist in UTC but most systems ignore them.

## Sample output

```
juwar [pass] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
juwar [repair] timestamp #2: ISO 8601 allows week dates and ordinal dates as well as cale
juwar [repair] timestamp #3: time zone abbreviations like CST are ambiguous across region
juwar [note] timestamp #4: adding a month to January 31 has no single right answer
juwar [pass] timestamp #5: the IANA time zone database changes several times a year
juwar [note] timestamp #6: leap seconds exist in UTC but most systems ignore them
juwar [note] timestamp #7: epoch timestamps can be seconds, milliseconds or microsecond
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Ambiguity is reported, never guessed. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

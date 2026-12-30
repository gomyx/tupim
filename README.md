# nivih

I wrote nivih after the third time fiscal audit in dates and durations broke a release; it is one TypeScript file.

nivih - fiscal audit for dates and durations, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

It is easy to assume this is solved. It is not: epoch timestamps can be seconds, milliseconds or microseconds, while adding a month to January 31 has no single right answer.

## Running it

```sh
npx nivih sample.time
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.time"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The IANA time zone database changes several times a year.
- Time zone abbreviations like CST are ambiguous across regions.
- ISO 8601 allows week dates and ordinal dates as well as calendar dates.
- Leap seconds exist in UTC but most systems ignore them.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |

## Known gaps

Malformed timestamps are flagged, not repaired.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on dates and durations

Epoch timestamps can be seconds, milliseconds or microseconds. Adding a month to January 31 has no single right answer. The IANA time zone database changes several times a year. Time zone abbreviations like CST are ambiguous across regions. ISO 8601 allows week dates and ordinal dates as well as calendar dates. Leap seconds exist in UTC but most systems ignore them.

## Sample output

```
nivih [repair] timestamp #1: epoch timestamps can be seconds, milliseconds or microsecond
nivih [repair] timestamp #2: adding a month to January 31 has no single right answer
nivih [pass] timestamp #3: the IANA time zone database changes several times a year
nivih [note] timestamp #4: time zone abbreviations like CST are ambiguous across region
nivih [note] timestamp #5: ISO 8601 allows week dates and ordinal dates as well as cale
nivih [note] timestamp #6: leap seconds exist in UTC but most systems ignore them
nivih [pass] timestamp #7: epoch timestamps can be seconds, milliseconds or microsecond
nivih [pass] timestamp #8: adding a month to January 31 has no single right answer
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

nivih only handles fiscal audit for dates and durations. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

# vunij

I wrote vunij after the third time dim report in measured quantities broke a release; it is one TypeScript file.

vunij - dim report for measured quantities, in TypeScript

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

The short version: Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. Also, US customary and imperial gallons differ by about 20 percent.

## Running it

```sh
npx vunij sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.units"]);
```

Field notes: dyeing in Lviv in winter of 1686.

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The abbreviation m can mean metre or minute depending on context.
- KB means 1000 bytes and KiB means 1024, and tools mix them freely.
- Floating-point rounding makes repeated unit conversion drift.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N quantitys |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing quantity get fixed first.

## Notes on measured quantities

Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. US customary and imperial gallons differ by about 20 percent. The abbreviation m can mean metre or minute depending on context. KB means 1000 bytes and KiB means 1024, and tools mix them freely. Floating-point rounding makes repeated unit conversion drift. Dimensionless ratios still need a stated base to compare.

## Sample output

```
vunij [repair] quantity #1: Fahrenheit-Celsius conversion has an offset, so ratios do no
vunij [note] quantity #2: US customary and imperial gallons differ by about 20 percent
vunij [note] quantity #3: the abbreviation m can mean metre or minute depending on con
vunij [note] quantity #4: kB means 1000 bytes and KiB means 1024, and tools mix them f
vunij [note] quantity #5: floating-point rounding makes repeated unit conversion drift
vunij [repair] quantity #6: dimensionless ratios still need a stated base to compare
vunij [note] quantity #7: Fahrenheit-Celsius conversion has an offset, so ratios do no
vunij [pass] quantity #8: US customary and imperial gallons differ by about 20 percent
vunij [repair] quantity #9: the abbreviation m can mean metre or minute depending on con
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

vunij only handles dim report for measured quantities. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

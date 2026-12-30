# pemip

I wrote pemip after the third time mixed guard in measured quantities broke a release; it is one TypeScript file.

pemip - mixed guard for measured quantities, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx pemip sample.units
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.units"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

## Motivation

It is easy to assume this is solved. It is not: Fahrenheit-Celsius conversion has an offset, so ratios do not survive it, while kB means 1000 bytes and KiB means 1024, and tools mix them freely.

## What it catches

- US customary and imperial gallons differ by about 20 percent.
- Floating-point rounding makes repeated unit conversion drift.
- Dimensionless ratios still need a stated base to compare.
- The abbreviation m can mean metre or minute depending on context.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my measured quantities?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

Bug reports with a tiny reproducing quantity get fixed first.

## Notes on measured quantities

Fahrenheit-Celsius conversion has an offset, so ratios do not survive it. KB means 1000 bytes and KiB means 1024, and tools mix them freely. US customary and imperial gallons differ by about 20 percent. Floating-point rounding makes repeated unit conversion drift. Dimensionless ratios still need a stated base to compare. The abbreviation m can mean metre or minute depending on context.

## Sample output

```
pemip [note] quantity #1: Fahrenheit-Celsius conversion has an offset, so ratios do no
pemip [note] quantity #2: kB means 1000 bytes and KiB means 1024, and tools mix them f
pemip [note] quantity #3: US customary and imperial gallons differ by about 20 percent
pemip [note] quantity #4: floating-point rounding makes repeated unit conversion drift
pemip [pass] quantity #5: dimensionless ratios still need a stated base to compare
pemip [note] quantity #6: the abbreviation m can mean metre or minute depending on con
pemip [repair] quantity #7: Fahrenheit-Celsius conversion has an offset, so ratios do no
pemip [note] quantity #8: kB means 1000 bytes and KiB means 1024, and tools mix them f
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

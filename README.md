# gorez

This repository holds gorez, a dependency-free TypeScript helper that makes row summary on CSV files predictable.

gorez: compact csv utility for row summary (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Excel adds a BOM and may use semicolons in some locales, and empty trailing columns change the field count per row.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx gorez input.csv
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.csv"]);
console.log(status);
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N rows |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- RFC 4180 is followed loosely; quoted newlines inside fields are common.
- Numeric-looking IDs lose leading zeros when opened in spreadsheets.
- Header names often differ only in case, spaces or punctuation.
- Mixed line endings appear when files are concatenated.

## FAQ

**Does it change my CSV files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Excel adds a BOM and may use semicolons in some locales. Empty trailing columns change the field count per row. RFC 4180 is followed loosely; quoted newlines inside fields are common. Numeric-looking IDs lose leading zeros when opened in spreadsheets. Header names often differ only in case, spaces or punctuation. Mixed line endings appear when files are concatenated.

## Example report

```
gorez: row 1: warn - Excel adds a BOM and may use semicolons in some locales
gorez: row 2: ok - empty trailing columns change the field count per row
gorez: row 3: warn - RFC 4180 is followed loosely; quoted newlines inside fields 
gorez: row 4: ok - numeric-looking IDs lose leading zeros when opened in spread
gorez: row 5: ok - header names often differ only in case, spaces or punctuatio
gorez: row 6: ok - mixed line endings appear when files are concatenated
gorez: row 7: fix - Excel adds a BOM and may use semicolons in some locales
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

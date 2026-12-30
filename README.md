# tobec

This repository holds tobec, a dependency-free TypeScript helper that makes array summary on JSON documents predictable.

tobec: compact json utility for array summary (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Second, key order is not significant, so canonical output needs an explicit sort.

## Usage

```sh
npx tobec input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Deeply nested arrays can exhaust a recursive parser's stack.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- NaN and Infinity are not valid JSON even though JavaScript can print them.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Key order is not significant, so canonical output needs an explicit sort. Deeply nested arrays can exhaust a recursive parser's stack. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. NaN and Infinity are not valid JSON even though JavaScript can print them. A UTF-8 byte order mark before the first brace breaks many strict parsers.

## Example report

```
tobec: document 1: warn - duplicate object keys are legal per RFC 8259 but most parser
tobec: document 2: fix - key order is not significant, so canonical output needs an e
tobec: document 3: ok - deeply nested arrays can exhaust a recursive parser's stack
tobec: document 4: fix - integers above 2^53 lose precision when parsed as IEEE-754 d
tobec: document 5: warn - NaN and Infinity are not valid JSON even though JavaScript c
tobec: document 6: fix - a UTF-8 byte order mark before the first brace breaks many s
tobec: document 7: fix - duplicate object keys are legal per RFC 8259 but most parser
tobec: document 8: fix - key order is not significant, so canonical output needs an e
tobec: document 9: warn - deeply nested arrays can exhaust a recursive parser's stack
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

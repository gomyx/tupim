# ciget

This repository holds ciget, a dependency-free TypeScript helper that makes utf16 audit on JSON documents predictable.

ciget: compact json utility for utf16 audit (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx ciget input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because key order is not significant, so canonical output needs an explicit sort. A related trap is that deeply nested arrays can exhaust a recursive parser's stack.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- NaN and Infinity are not valid JSON even though JavaScript can print them.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed document; it reports what it cannot handle.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams documents where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Key order is not significant, so canonical output needs an explicit sort. Deeply nested arrays can exhaust a recursive parser's stack. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. A UTF-8 byte order mark before the first brace breaks many strict parsers. NaN and Infinity are not valid JSON even though JavaScript can print them.

## Example report

```
ciget: document 1: warn - key order is not significant, so canonical output needs an e
ciget: document 2: warn - deeply nested arrays can exhaust a recursive parser's stack
ciget: document 3: ok - duplicate object keys are legal per RFC 8259 but most parser
ciget: document 4: fix - integers above 2^53 lose precision when parsed as IEEE-754 d
ciget: document 5: fix - a UTF-8 byte order mark before the first brace breaks many s
ciget: document 6: fix - NaN and Infinity are not valid JSON even though JavaScript c
ciget: document 7: ok - key order is not significant, so canonical output needs an e
ciget: document 8: fix - deeply nested arrays can exhaust a recursive parser's stack
ciget: document 9: ok - duplicate object keys are legal per RFC 8259 but most parser
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

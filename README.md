# ninax

ninax grew out of a script I kept copying between projects to handle utf16 map in JSON documents.

ninax: compact json utility for utf16 map (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: deeply nested arrays can exhaust a recursive parser's stack, and integers above 2^53 lose precision when parsed as IEEE-754 doubles.

## Usage

```sh
npx ninax input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- Key order is not significant, so canonical output needs an explicit sort.
- NaN and Infinity are not valid JSON even though JavaScript can print them.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N documents |

## Limitations

It does not try to repair every malformed document; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Deeply nested arrays can exhaust a recursive parser's stack. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. A UTF-8 byte order mark before the first brace breaks many strict parsers. Key order is not significant, so canonical output needs an explicit sort. NaN and Infinity are not valid JSON even though JavaScript can print them. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## Example report

```
ninax: document 1: fix - deeply nested arrays can exhaust a recursive parser's stack
ninax: document 2: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
ninax: document 3: ok - a UTF-8 byte order mark before the first brace breaks many s
ninax: document 4: ok - key order is not significant, so canonical output needs an e
ninax: document 5: warn - NaN and Infinity are not valid JSON even though JavaScript c
ninax: document 6: warn - duplicate object keys are legal per RFC 8259 but most parser
ninax: document 7: fix - deeply nested arrays can exhaust a recursive parser's stack
ninax: document 8: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
ninax: document 9: ok - a UTF-8 byte order mark before the first brace breaks many s
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

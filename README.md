# kuqar

kuqar is a small TypeScript tool for sha1 score on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

kuqar: compact hash utility for sha1 score (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: line-ending conversion changes the hash of a text file, and the same file hashed in text mode on Windows can differ.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx kuqar input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Truncated digests are common in UIs but weaker.
- Base64 and base64url encodings differ in two characters and padding.
- SRI strings prefix the algorithm name, which plain digests lack.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Line-ending conversion changes the hash of a text file. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker. Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value.

## Example report

```
kuqar: digest 1: ok - line-ending conversion changes the hash of a text file
kuqar: digest 2: ok - the same file hashed in text mode on Windows can differ
kuqar: digest 3: warn - truncated digests are common in UIs but weaker
kuqar: digest 4: ok - base64 and base64url encodings differ in two characters and 
kuqar: digest 5: fix - SRI strings prefix the algorithm name, which plain digests l
kuqar: digest 6: warn - hex digests may be upper or lower case for the same value
kuqar: digest 7: ok - line-ending conversion changes the hash of a text file
kuqar: digest 8: warn - the same file hashed in text mode on Windows can differ
kuqar: digest 9: warn - truncated digests are common in UIs but weaker
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

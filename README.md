# mojud

mojud grew out of a script I kept copying between projects to handle hex stats in checksums and digests.

mojud: compact hash utility for hex stats (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because SRI strings prefix the algorithm name, which plain digests lack. A related trap is that truncated digests are common in UIs but weaker.

## Usage

```sh
npx mojud input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Hex digests may be upper or lower case for the same value.
- The same file hashed in text mode on Windows can differ.
- Base64 and base64url encodings differ in two characters and padding.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

SRI strings prefix the algorithm name, which plain digests lack. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value. The same file hashed in text mode on Windows can differ. Base64 and base64url encodings differ in two characters and padding. Line-ending conversion changes the hash of a text file.

## Example report

```
mojud: digest 1: ok - SRI strings prefix the algorithm name, which plain digests l
mojud: digest 2: fix - truncated digests are common in UIs but weaker
mojud: digest 3: fix - hex digests may be upper or lower case for the same value
mojud: digest 4: fix - the same file hashed in text mode on Windows can differ
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

mojud only handles hex stats for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest digest that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

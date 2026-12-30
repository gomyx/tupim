# jocaj

jocaj checks checksums and digests for hex trace problems and prints a short, stable report you can diff in CI.

jocaj: compact hash utility for hex trace (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, the same file hashed in text mode on Windows can differ. Second, SRI strings prefix the algorithm name, which plain digests lack.

## Usage

```sh
npx jocaj input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Truncated digests are common in UIs but weaker.
- Base64 and base64url encodings differ in two characters and padding.
- Line-ending conversion changes the hash of a text file.
- Hex digests may be upper or lower case for the same value.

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
| `--max N` | stop after N digests |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

The same file hashed in text mode on Windows can differ. SRI strings prefix the algorithm name, which plain digests lack. Truncated digests are common in UIs but weaker. Base64 and base64url encodings differ in two characters and padding. Line-ending conversion changes the hash of a text file. Hex digests may be upper or lower case for the same value.

## Example report

```
jocaj: digest 1: fix - the same file hashed in text mode on Windows can differ
jocaj: digest 2: warn - SRI strings prefix the algorithm name, which plain digests l
jocaj: digest 3: fix - truncated digests are common in UIs but weaker
jocaj: digest 4: ok - base64 and base64url encodings differ in two characters and 
jocaj: digest 5: ok - line-ending conversion changes the hash of a text file
jocaj: digest 6: warn - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

jocaj only handles hex trace for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

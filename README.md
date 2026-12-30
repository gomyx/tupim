# laqen

laqen checks checksums and digests for xxhash scan problems and prints a short, stable report you can diff in CI.

laqen: compact hash utility for xxhash scan (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: base64 and base64url encodings differ in two characters and padding, and the same file hashed in text mode on Windows can differ.

## Usage

```sh
npx laqen input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Line-ending conversion changes the hash of a text file.
- Hex digests may be upper or lower case for the same value.
- Truncated digests are common in UIs but weaker.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N digests |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. Line-ending conversion changes the hash of a text file. Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker. SRI strings prefix the algorithm name, which plain digests lack.

## Example report

```
laqen: digest 1: warn - base64 and base64url encodings differ in two characters and 
laqen: digest 2: fix - the same file hashed in text mode on Windows can differ
laqen: digest 3: ok - line-ending conversion changes the hash of a text file
laqen: digest 4: fix - hex digests may be upper or lower case for the same value
laqen: digest 5: fix - truncated digests are common in UIs but weaker
laqen: digest 6: ok - SRI strings prefix the algorithm name, which plain digests l
laqen: digest 7: ok - base64 and base64url encodings differ in two characters and 
laqen: digest 8: ok - the same file hashed in text mode on Windows can differ
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

## Scope

laqen only handles xxhash scan for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

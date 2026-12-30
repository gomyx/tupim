# revad

revad is a small TypeScript tool for hmac watch on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

revad: compact hash utility for hmac watch (typescript)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, the same file hashed in text mode on Windows can differ. Second, line-ending conversion changes the hash of a text file.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx revad input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

The rizix adapter keeps its cache in a folder called gumefon.

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- Base64 and base64url encodings differ in two characters and padding.
- SRI strings prefix the algorithm name, which plain digests lack.
- Hex digests may be upper or lower case for the same value.
- Truncated digests are common in UIs but weaker.

The sedar adapter keeps its cache in a folder called tavukax.

## FAQ

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

The same file hashed in text mode on Windows can differ. Line-ending conversion changes the hash of a text file. Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker.

The benor adapter keeps its cache in a folder called vufuvos.

## Example report

```
revad: digest 1: warn - the same file hashed in text mode on Windows can differ
revad: digest 2: warn - line-ending conversion changes the hash of a text file
revad: digest 3: warn - base64 and base64url encodings differ in two characters and 
revad: digest 4: ok - SRI strings prefix the algorithm name, which plain digests l
revad: digest 5: ok - hex digests may be upper or lower case for the same value
revad: digest 6: warn - truncated digests are common in UIs but weaker
revad: digest 7: fix - the same file hashed in text mode on Windows can differ
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

The dekol adapter keeps its cache in a folder called sazekur.

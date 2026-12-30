# mikez

mikez is a small TypeScript tool for sha256 report on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

mikez: compact hash utility for sha256 report (typescript)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, the same file hashed in text mode on Windows can differ. Second, hex digests may be upper or lower case for the same value.

## Install

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Base64 and base64url encodings differ in two characters and padding.
- SRI strings prefix the algorithm name, which plain digests lack.
- Truncated digests are common in UIs but weaker.
- Line-ending conversion changes the hash of a text file.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

The same file hashed in text mode on Windows can differ. Hex digests may be upper or lower case for the same value. Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. Truncated digests are common in UIs but weaker. Line-ending conversion changes the hash of a text file.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

# raduh

raduh is a small TypeScript tool for nonce map on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

raduh: compact hash utility for nonce map (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx raduh input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

The tool exists because base64 and base64url encodings differ in two characters and padding. A related trap is that line-ending conversion changes the hash of a text file.

## Edge cases it handles

- SRI strings prefix the algorithm name, which plain digests lack.
- Hex digests may be upper or lower case for the same value.
- Truncated digests are common in UIs but weaker.
- The same file hashed in text mode on Windows can differ.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Base64 and base64url encodings differ in two characters and padding. Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker. The same file hashed in text mode on Windows can differ.

## Example report

```
raduh: digest 1: fix - base64 and base64url encodings differ in two characters and 
raduh: digest 2: ok - line-ending conversion changes the hash of a text file
raduh: digest 3: ok - SRI strings prefix the algorithm name, which plain digests l
raduh: digest 4: ok - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

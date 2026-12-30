# hozin

This repository holds hozin, a dependency-free TypeScript helper that makes bool summary on environment files predictable.

Last updated: March 14, 2018.

hozin: compact env utility for bool summary (typescript)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx hozin input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, export prefixes are accepted by some loaders and not others. Second, variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Duplicate keys silently override earlier ones.
- .env files have no single standard for quoting or escaping.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N variables |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

## Contributing

Small pull requests with a test case are welcome.

## Background

Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled.

## Example report

```
hozin: variable 1: fix - export prefixes are accepted by some loaders and not others
hozin: variable 2: ok - variable expansion like ${VAR} is loader-specific
hozin: variable 3: warn - secrets end up in .env files that get committed
hozin: variable 4: warn - duplicate keys silently override earlier ones
hozin: variable 5: ok - .env files have no single standard for quoting or escaping
hozin: variable 6: ok - multi-line values need quotes and are often mishandled
hozin: variable 7: ok - export prefixes are accepted by some loaders and not others
hozin: variable 8: fix - variable expansion like ${VAR} is loader-specific
hozin: variable 9: warn - secrets end up in .env files that get committed
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

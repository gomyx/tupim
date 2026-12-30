# sevac

This repository holds sevac, a dependency-free TypeScript helper that makes dotenv guard on environment files predictable.

sevac: compact env utility for dotenv guard (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx sevac input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, secrets end up in .env files that get committed. Second, export prefixes are accepted by some loaders and not others.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- Variable expansion like ${VAR} is loader-specific.
- Multi-line values need quotes and are often mishandled.
- .env files have no single standard for quoting or escaping.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping.

## Example report

```
sevac: variable 1: fix - secrets end up in .env files that get committed
sevac: variable 2: fix - export prefixes are accepted by some loaders and not others
sevac: variable 3: warn - duplicate keys silently override earlier ones
sevac: variable 4: fix - variable expansion like ${VAR} is loader-specific
sevac: variable 5: fix - multi-line values need quotes and are often mishandled
sevac: variable 6: warn - .env files have no single standard for quoting or escaping
sevac: variable 7: warn - secrets end up in .env files that get committed
sevac: variable 8: fix - export prefixes are accepted by some loaders and not others
sevac: variable 9: ok - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

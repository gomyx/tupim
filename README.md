# ziwer

ziwer grew out of a script I kept copying between projects to handle flag watch in environment files.

ziwer: compact env utility for flag watch (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because variable expansion like ${VAR} is loader-specific. A related trap is that multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx ziwer input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N variables |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.
- Secrets end up in .env files that get committed.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. Secrets end up in .env files that get committed.

## Example report

```
ziwer: variable 1: fix - variable expansion like ${VAR} is loader-specific
ziwer: variable 2: warn - multi-line values need quotes and are often mishandled
ziwer: variable 3: ok - .env files have no single standard for quoting or escaping
ziwer: variable 4: ok - duplicate keys silently override earlier ones
ziwer: variable 5: ok - export prefixes are accepted by some loaders and not others
ziwer: variable 6: warn - secrets end up in .env files that get committed
ziwer: variable 7: fix - variable expansion like ${VAR} is loader-specific
ziwer: variable 8: warn - multi-line values need quotes and are often mishandled
ziwer: variable 9: warn - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

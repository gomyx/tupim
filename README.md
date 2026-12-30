# wehas

This repository holds wehas, a dependency-free TypeScript helper that makes unused stats on environment files predictable.

wehas: compact env utility for unused stats (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx wehas input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because multi-line values need quotes and are often mishandled. A related trap is that variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.
- Secrets end up in .env files that get committed.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## FAQ

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Multi-line values need quotes and are often mishandled. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed.

## Example report

```
wehas: variable 1: warn - multi-line values need quotes and are often mishandled
wehas: variable 2: fix - variable expansion like ${VAR} is loader-specific
wehas: variable 3: ok - duplicate keys silently override earlier ones
wehas: variable 4: ok - export prefixes are accepted by some loaders and not others
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

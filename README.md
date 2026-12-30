# dewaz

dewaz checks environment files for port map problems and prints a short, stable report you can diff in CI.

dewaz: compact env utility for port map (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx dewaz input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because variable expansion like ${VAR} is loader-specific. A related trap is that multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- Duplicate keys silently override earlier ones.
- .env files have no single standard for quoting or escaping.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Variable expansion like ${VAR} is loader-specific. Multi-line values need quotes and are often mishandled. Export prefixes are accepted by some loaders and not others. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Secrets end up in .env files that get committed.

## Example report

```
dewaz: variable 1: fix - variable expansion like ${VAR} is loader-specific
dewaz: variable 2: warn - multi-line values need quotes and are often mishandled
dewaz: variable 3: fix - export prefixes are accepted by some loaders and not others
dewaz: variable 4: warn - duplicate keys silently override earlier ones
dewaz: variable 5: warn - .env files have no single standard for quoting or escaping
dewaz: variable 6: fix - secrets end up in .env files that get committed
dewaz: variable 7: ok - variable expansion like ${VAR} is loader-specific
dewaz: variable 8: ok - multi-line values need quotes and are often mishandled
dewaz: variable 9: warn - export prefixes are accepted by some loaders and not others
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

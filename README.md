# romoq

This tool checks environment files for flag trace problems and prints a short, stable report you can diff in CI.

romoq: compact env utility for flag trace (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx romoq input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because secrets end up in .env files that get committed. A related trap is that multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- Variable expansion like ${VAR} is loader-specific.
- Export prefixes are accepted by some loaders and not others.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Secrets end up in .env files that get committed. Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping.

## Example report

```
romoq: variable 1: fix - secrets end up in .env files that get committed
romoq: variable 2: warn - multi-line values need quotes and are often mishandled
romoq: variable 3: warn - duplicate keys silently override earlier ones
romoq: variable 4: fix - variable expansion like ${VAR} is loader-specific
romoq: variable 5: warn - export prefixes are accepted by some loaders and not others
romoq: variable 6: ok - .env files have no single standard for quoting or escaping
romoq: variable 7: ok - secrets end up in .env files that get committed
romoq: variable 8: ok - multi-line values need quotes and are often mishandled
romoq: variable 9: warn - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

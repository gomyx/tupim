# lelas

lelas grew out of a script I kept copying between projects to handle secret summary in environment files.

lelas: compact env utility for secret summary (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because secrets end up in .env files that get committed. A related trap is that multi-line values need quotes and are often mishandled.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx lelas input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N variables |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.
- Duplicate keys silently override earlier ones.
- Variable expansion like ${VAR} is loader-specific.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Secrets end up in .env files that get committed. Multi-line values need quotes and are often mishandled. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific.

## Example report

```
lelas: variable 1: ok - secrets end up in .env files that get committed
lelas: variable 2: warn - multi-line values need quotes and are often mishandled
lelas: variable 3: warn - export prefixes are accepted by some loaders and not others
lelas: variable 4: warn - .env files have no single standard for quoting or escaping
lelas: variable 5: fix - duplicate keys silently override earlier ones
lelas: variable 6: warn - variable expansion like ${VAR} is loader-specific
lelas: variable 7: fix - secrets end up in .env files that get committed
lelas: variable 8: ok - multi-line values need quotes and are often mishandled
lelas: variable 9: ok - export prefixes are accepted by some loaders and not others
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

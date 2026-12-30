# tusef

tusef checks environment files for export watch problems and prints a short, stable report you can diff in CI.

tusef: compact env utility for export watch (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line values need quotes and are often mishandled, and duplicate keys silently override earlier ones.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx tusef input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N variables |

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Variable expansion like ${VAR} is loader-specific.
- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping.

## Example report

```
tusef: variable 1: fix - multi-line values need quotes and are often mishandled
tusef: variable 2: fix - duplicate keys silently override earlier ones
tusef: variable 3: ok - secrets end up in .env files that get committed
tusef: variable 4: warn - variable expansion like ${VAR} is loader-specific
tusef: variable 5: warn - export prefixes are accepted by some loaders and not others
tusef: variable 6: warn - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

# kirim

kirim grew out of a script I kept copying between projects to handle multiline sort in environment files.

kirim: compact env utility for multiline sort (typescript)


## Example report

```
kirim: variable 1: warn - multi-line values need quotes and are often mishandled
kirim: variable 2: warn - duplicate keys silently override earlier ones
kirim: variable 3: fix - export prefixes are accepted by some loaders and not others
kirim: variable 4: ok - .env files have no single standard for quoting or escaping
kirim: variable 5: ok - variable expansion like ${VAR} is loader-specific
kirim: variable 6: warn - secrets end up in .env files that get committed
```

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line values need quotes and are often mishandled, and duplicate keys silently override earlier ones.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N variables |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.
- Secrets end up in .env files that get committed.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx kirim input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Background

Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed.

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

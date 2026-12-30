# mimaw

mimaw grew out of a script I kept copying between projects to handle bool stats in environment files.

mimaw: compact env utility for bool stats (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
npx mimaw input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line values need quotes and are often mishandled, and duplicate keys silently override earlier ones.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Variable expansion like ${VAR} is loader-specific.
- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.
- .env files have no single standard for quoting or escaping.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N variables |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. .env files have no single standard for quoting or escaping.

## Example report

```
mimaw: variable 1: fix - multi-line values need quotes and are often mishandled
mimaw: variable 2: ok - duplicate keys silently override earlier ones
mimaw: variable 3: fix - variable expansion like ${VAR} is loader-specific
mimaw: variable 4: ok - secrets end up in .env files that get committed
mimaw: variable 5: warn - export prefixes are accepted by some loaders and not others
mimaw: variable 6: warn - .env files have no single standard for quoting or escaping
mimaw: variable 7: fix - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

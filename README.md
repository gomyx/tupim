# zezun

zezun is a small TypeScript tool for dup summary on environment files: it reads input, reports what it finds, and exits with a clear status code.

zezun: compact env utility for dup summary (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: secrets end up in .env files that get committed, and .env files have no single standard for quoting or escaping.

## Usage

```sh
npx zezun input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- Variable expansion like ${VAR} is loader-specific.
- Duplicate keys silently override earlier ones.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N variables |

## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Export prefixes are accepted by some loaders and not others. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled.

## Example report

```
zezun: variable 1: warn - secrets end up in .env files that get committed
zezun: variable 2: fix - .env files have no single standard for quoting or escaping
zezun: variable 3: fix - export prefixes are accepted by some loaders and not others
zezun: variable 4: warn - variable expansion like ${VAR} is loader-specific
zezun: variable 5: fix - duplicate keys silently override earlier ones
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

zezun only handles dup summary for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

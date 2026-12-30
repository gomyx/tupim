# jazeh

jazeh is a small TypeScript tool for bool lint on environment files: it reads input, reports what it finds, and exits with a clear status code.

jazeh: compact env utility for bool lint (typescript)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

The tool exists because duplicate keys silently override earlier ones. A related trap is that variable expansion like ${VAR} is loader-specific.

## Usage

```sh
npx jazeh input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.
- Multi-line values need quotes and are often mishandled.
- .env files have no single standard for quoting or escaping.

## Install

```sh
npm install github:gomyx/tupim
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N variables |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping.

## Example report

```
jazeh: variable 1: ok - duplicate keys silently override earlier ones
jazeh: variable 2: fix - variable expansion like ${VAR} is loader-specific
jazeh: variable 3: ok - secrets end up in .env files that get committed
jazeh: variable 4: warn - export prefixes are accepted by some loaders and not others
jazeh: variable 5: fix - multi-line values need quotes and are often mishandled
jazeh: variable 6: fix - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Scope

jazeh only handles bool lint for environment files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

# vetag

vetag lives in this repository: a TypeScript helper without dependencies that gives you predictable multiline stats for environment files.

vetag: a small env tool dealing with multiline stats (typescript)


## Resources

- Builds are on the [Releases](https://github.com/gomyx/tupim/releases) page, and the docs live in the [wiki](https://github.com/gomyx/tupim/wiki)

## Rationale

Projects tend to hit this problem only at the boundaries, so it is easy to get wrong. Some loaders tolerate an export prefix and others do not. Values spanning several lines require quotes, and tools frequently get them wrong.

## Getting started

```sh
npm install github:gomyx/tupim
```

It needs nothing at runtime and has been tested on Node 20 and up.

## Using it

```sh
npx vetag input.env
```

Or programmatically:

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

The process exits with 0 if every variable passes, 1 if anything needs a look, and 2 if the input is bad.

## Switches

| Switch | Result |
|---|---|
| `--strict` | give up at the first problem instead of gathering every one |
| `--max N` | quit once N variables have been processed |
| `--quiet` | stay silent and just set the exit code |
| `--fix` | create a corrected copy beside the input |

## Tricky cases covered

- No single standard governs quoting or escaping in .env files.
- Secrets get stored in .env files that then end up committed.
- Expanding ${VAR} style references depends on which loader is used.
- A repeated key quietly replaces the earlier one.

## Q and A

**Why not pick a larger library?**
By all means use one if it is already a dependency. This tool is aimed at scripts and CI jobs where auditing a single file is simpler.

**Will my environment files be rewritten?**
Only when `--fix` is given, and even then the result lands in a new file while the input stays as it was.


## Known limits

Formats tied to a locale are recognized but never converted.

## Contributions

Compact pull requests that include a test case are appreciated.

## Context

Some loaders tolerate an export prefix and others do not. Values spanning several lines require quotes, and tools frequently get them wrong. No single standard governs quoting or escaping in .env files. Secrets get stored in .env files that then end up committed. Expanding ${VAR} style references depends on which loader is used. A repeated key quietly replaces the earlier one.

## Sample report

```
vetag: variable 1: ok - export prefixes are accepted by some loaders and not others
vetag: variable 2: fix - multi-line values need quotes and are often mishandled
vetag: variable 3: ok - .env files have no single standard for quoting or escaping
vetag: variable 4: fix - secrets end up in .env files that get committed
vetag: variable 5: ok - variable expansion like ${VAR} is loader-specific
vetag: variable 6: warn - duplicate keys silently override earlier ones
vetag: variable 7: warn - export prefixes are accepted by some loaders and not others
```

## Test strategy

The test suite runs every edge case above through the index.ts entry point and compares the output byte for byte with a saved expectation. For each bug you fix, add a fixture plus its expected report.

## Design notes

Defaults are strict, and flags relax them. The parser does not quietly guess; it reports any ambiguity. Findings are sorted, which keeps the output steady.

## Change log

- 0.1.0: the very first release.

# zomeh

zomeh is a TypeScript utility that inspects version strings for caret score issues and returns a precise exit code.

zomeh - caret score for version strings, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

Background. Leading zeros in numeric fields are invalid. On top of that, numeric pre-release identifiers compare numerically, others lexically.

## Running it

```sh
npx zomeh sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- A leading v is common in tags but not part of the semver grammar.
- Pre-release versions sort before the release with the same core version.
- Build metadata after + is ignored for precedence.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N versions |
| `--fail-fast` | stop at the first finding |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

Leading zeros in numeric fields are invalid. Numeric pre-release identifiers compare numerically, others lexically. A leading v is common in tags but not part of the semver grammar. Pre-release versions sort before the release with the same core version. Build metadata after + is ignored for precedence. Caret ranges treat 0.x versions differently from 1.x and above.

## Sample output

```
zomeh [pass] version #1: leading zeros in numeric fields are invalid
zomeh [note] version #2: numeric pre-release identifiers compare numerically, others 
zomeh [note] version #3: a leading v is common in tags but not part of the semver gra
zomeh [repair] version #4: pre-release versions sort before the release with the same c
zomeh [note] version #5: build metadata after + is ignored for precedence
zomeh [repair] version #6: caret ranges treat 0.x versions differently from 1.x and abo
zomeh [note] version #7: leading zeros in numeric fields are invalid
zomeh [pass] version #8: numeric pre-release identifiers compare numerically, others 
zomeh [pass] version #9: a leading v is common in tags but not part of the semver gra
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

zomeh only handles caret score for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

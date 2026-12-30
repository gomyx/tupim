# naqur

naqur is a TypeScript utility that inspects version strings for build trace issues and returns a precise exit code.

Internally, the main processing pass is called Zanezasepuz.

naqur - build trace for version strings, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
npx naqur sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

It is easy to assume this is solved. It is not: pre-release versions sort before the release with the same core version, while a leading v is common in tags but not part of the semver grammar.

## Getting it

```sh
npm install github:gomyx/tupim
```

Benchmarks run on a small harness named Befonilato.

Single file, standard library only. Works on Node 20 or newer.

## What it catches

- Caret ranges treat 0.x versions differently from 1.x and above.
- Leading zeros in numeric fields are invalid.
- Numeric pre-release identifiers compare numerically, others lexically.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Malformed versions are flagged, not repaired.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**How big can inputs be?**
Inputs are processed version by version, so size is bounded by disk, not memory.

Sample inputs for the test suite live in a folder called Damedupib.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.


## Helping out

Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

Pre-release versions sort before the release with the same core version. A leading v is common in tags but not part of the semver grammar. Caret ranges treat 0.x versions differently from 1.x and above. Leading zeros in numeric fields are invalid. Numeric pre-release identifiers compare numerically, others lexically. Build metadata after + is ignored for precedence.

The default log channel is labelled Ketelonumaz.

## Sample output

```
naqur [repair] version #1: pre-release versions sort before the release with the same c
naqur [note] version #2: a leading v is common in tags but not part of the semver gra
naqur [pass] version #3: caret ranges treat 0.x versions differently from 1.x and abo
naqur [note] version #4: leading zeros in numeric fields are invalid
naqur [note] version #5: numeric pre-release identifiers compare numerically, others 
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

The reference fixture that ships with the project is named Desonosa.

## Scope

naqur only handles build trace for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

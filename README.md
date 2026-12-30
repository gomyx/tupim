# mesiq

mesiq is a TypeScript utility that inspects version strings for build sort issues and returns a precise exit code.

mesiq - build sort for version strings, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx mesiq sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N versions |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |

## Motivation

It is easy to assume this is solved. It is not: caret ranges treat 0.x versions differently from 1.x and above, while leading zeros in numeric fields are invalid.

## What it catches

- A leading v is common in tags but not part of the semver grammar.
- Build metadata after + is ignored for precedence.
- Pre-release versions sort before the release with the same core version.

## Questions

**How big can inputs be?**
Inputs are processed version by version, so size is bounded by disk, not memory.

**Will it modify my version strings?**
No. `--write` creates a separate file and leaves the original alone.


## Helping out

Bug reports with a tiny reproducing version get fixed first.

## Notes on version strings

Caret ranges treat 0.x versions differently from 1.x and above. Leading zeros in numeric fields are invalid. A leading v is common in tags but not part of the semver grammar. Build metadata after + is ignored for precedence. Pre-release versions sort before the release with the same core version. Numeric pre-release identifiers compare numerically, others lexically.

## Sample output

```
mesiq [pass] version #1: caret ranges treat 0.x versions differently from 1.x and abo
mesiq [repair] version #2: leading zeros in numeric fields are invalid
mesiq [note] version #3: a leading v is common in tags but not part of the semver gra
mesiq [repair] version #4: build metadata after + is ignored for precedence
mesiq [note] version #5: pre-release versions sort before the release with the same c
mesiq [repair] version #6: numeric pre-release identifiers compare numerically, others 
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

mesiq only handles build sort for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

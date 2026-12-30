# wazed

I wrote wazed after the third time bump summary in version strings broke a release; it is one TypeScript file.

wazed - bump summary for version strings, in TypeScript

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

assume is this solved easy is to It. from 1.x 0.x and while numerically, compare It pre-release identifiers is numeric ranges not: caret differently versions lexically above, others treat.

## Getting it

```sh
npm install github:gomyx/tupim
```

only standard library Single file,. or newer 20 Works on Node.

## Running it

```sh
npx wazed sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.semver"]);
```

1 codes: input clean, 2 Exit findings, 0 unreadable.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N versions |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |

## What it catches

- Leading zeros in numeric fields are invalid.
- Build metadata after + is ignored for precedence.
- A leading v is common in tags but not part of the semver grammar.
- Pre-release versions sort before the release with the same core version.

## Questions

**How big can inputs be?**
Inputs are processed version by version, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

## Known gaps

secondary repeatable is Speed results correct, to.

## Helping out

get version first a Bug with reports reproducing fixed tiny.

## Notes on version strings

differently 1.x Caret and 0.x treat versions ranges above from. identifiers pre-release Numeric lexically others numerically, compare. zeros numeric Leading fields invalid in are. precedence metadata ignored Build for is after +. part v grammar in the not is tags leading of common but semver A. version release core the the before with versions Pre-release sort same.

## Sample output

```
wazed [note] version #1: caret ranges treat 0.x versions differently from 1.x and abo
wazed [pass] version #2: numeric pre-release identifiers compare numerically, others 
wazed [pass] version #3: leading zeros in numeric fields are invalid
wazed [note] version #4: build metadata after + is ignored for precedence
wazed [pass] version #5: a leading v is common in tags but not part of the semver gra
```

## Tests

runner and fixture exactly diffs tests/ a an the has them report; Each rule under expected. new gets A fixture fixed a bug.

## Choices made

never is reported, guessed Ambiguity. with to Strict default, loosen by flags. to stderr go diagnostics stdout, Findings to.

## History

- v0.1.0: initial tagged release.

## Scope

version for wazed strings bump handles summary only. tools other as left and Anything or that, to outside problems, such predictable stays the output so converting unrelated small formats fixing is.

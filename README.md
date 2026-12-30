# guges

Use guges when you want encoding fix on XML documents to fail loudly in CI instead of quietly in production.

Encoding fix checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: whitespace between elements may or may not be significant. Example two: external entities can read local files if the parser resolves them (XXE).

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx guges sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N elements |
| `--json` | emit a JSON array of findings |

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- An XML declaration's encoding must match the actual bytes.
- Attribute order is not significant, so canonical form needs sorting.
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Whitespace between elements may or may not be significant. External entities can read local files if the parser resolves them (XXE). Namespace prefixes are arbitrary; only the URI identifies the namespace. An XML declaration's encoding must match the actual bytes. Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[OK] guges element=1 whitespace between elements may or may not be significant
[OK] guges element=2 external entities can read local files if the parser resolve
[FIXABLE] guges element=3 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] guges element=4 an XML declaration's encoding must match the actual bytes
[FIXABLE] guges element=5 attribute order is not significant, so canonical form needs 
[OK] guges element=6 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] guges element=7 whitespace between elements may or may not be significant
[WARN] guges element=8 external entities can read local files if the parser resolve
[WARN] guges element=9 namespace prefixes are arbitrary; only the URI identifies th
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

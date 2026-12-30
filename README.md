# vukeb

Use vukeb when you want xml audit on XML documents to fail loudly in CI instead of quietly in production.

Xml audit checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: namespace prefixes are arbitrary; only the URI identifies the namespace. Example two: whitespace between elements may or may not be significant.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx vukeb sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- An XML declaration's encoding must match the actual bytes.
- External entities can read local files if the parser resolves them (XXE).
- Attribute order is not significant, so canonical form needs sorting.
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads elements incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Namespace prefixes are arbitrary; only the URI identifies the namespace. Whitespace between elements may or may not be significant. An XML declaration's encoding must match the actual bytes. External entities can read local files if the parser resolves them (XXE). Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[OK] vukeb element=1 namespace prefixes are arbitrary; only the URI identifies th
[OK] vukeb element=2 whitespace between elements may or may not be significant
[WARN] vukeb element=3 an XML declaration's encoding must match the actual bytes
[WARN] vukeb element=4 external entities can read local files if the parser resolve
[FIXABLE] vukeb element=5 attribute order is not significant, so canonical form needs 
[FIXABLE] vukeb element=6 CDATA sections and escaped text are equivalent after parsing
[OK] vukeb element=7 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] vukeb element=8 whitespace between elements may or may not be significant
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

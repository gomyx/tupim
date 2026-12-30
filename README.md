# xeqeg

xeqeg validates XML documents for entity sort and reports problems in a stable, sortable format.

Entity sort checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Attribute order is not significant, so canonical form needs sorting. That alone justifies a check. Add the fact that whitespace between elements may or may not be significant.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xeqeg sample.xml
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
| `--first N` | check only the first N elements |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- External entities can read local files if the parser resolves them (XXE).
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads elements incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Attribute order is not significant, so canonical form needs sorting. Whitespace between elements may or may not be significant. Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). CDATA sections and escaped text are equivalent after parsing. An XML declaration's encoding must match the actual bytes.

## Example run

```
[FIXABLE] xeqeg element=1 attribute order is not significant, so canonical form needs 
[FIXABLE] xeqeg element=2 whitespace between elements may or may not be significant
[OK] xeqeg element=3 namespace prefixes are arbitrary; only the URI identifies th
[OK] xeqeg element=4 external entities can read local files if the parser resolve
[OK] xeqeg element=5 CDATA sections and escaped text are equivalent after parsing
[OK] xeqeg element=6 an XML declaration's encoding must match the actual bytes
[OK] xeqeg element=7 attribute order is not significant, so canonical form needs 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xeqeg only handles entity sort for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

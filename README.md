# hejam

Use hejam when you want xxe stats on XML documents to fail loudly in CI instead of quietly in production.

Xxe stats checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx hejam sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: an XML declaration's encoding must match the actual bytes. Example two: CDATA sections and escaped text are equivalent after parsing.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- External entities can read local files if the parser resolves them (XXE).
- Attribute order is not significant, so canonical form needs sorting.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). Attribute order is not significant, so canonical form needs sorting. Whitespace between elements may or may not be significant.

## Example run

```
[FIXABLE] hejam element=1 an XML declaration's encoding must match the actual bytes
[OK] hejam element=2 CDATA sections and escaped text are equivalent after parsing
[FIXABLE] hejam element=3 namespace prefixes are arbitrary; only the URI identifies th
[OK] hejam element=4 external entities can read local files if the parser resolve
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

hejam only handles xxe stats for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

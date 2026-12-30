# muqak

muqak validates XML documents for xpath map and reports problems in a stable, sortable format.

Xpath map checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: namespace prefixes are arbitrary; only the URI identifies the namespace; and separately, whitespace between elements may or may not be significant.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx muqak sample.xml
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N elements |

## Checks

- Attribute order is not significant, so canonical form needs sorting.
- An XML declaration's encoding must match the actual bytes.
- External entities can read local files if the parser resolves them (XXE).
- CDATA sections and escaped text are equivalent after parsing.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Namespace prefixes are arbitrary; only the URI identifies the namespace. Whitespace between elements may or may not be significant. Attribute order is not significant, so canonical form needs sorting. An XML declaration's encoding must match the actual bytes. External entities can read local files if the parser resolves them (XXE). CDATA sections and escaped text are equivalent after parsing.

## Example run

```
[WARN] muqak element=1 namespace prefixes are arbitrary; only the URI identifies th
[WARN] muqak element=2 whitespace between elements may or may not be significant
[FIXABLE] muqak element=3 attribute order is not significant, so canonical form needs 
[WARN] muqak element=4 an XML declaration's encoding must match the actual bytes
[FIXABLE] muqak element=5 external entities can read local files if the parser resolve
[OK] muqak element=6 CDATA sections and escaped text are equivalent after parsing
[OK] muqak element=7 namespace prefixes are arbitrary; only the URI identifies th
[OK] muqak element=8 whitespace between elements may or may not be significant
[WARN] muqak element=9 attribute order is not significant, so canonical form needs 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

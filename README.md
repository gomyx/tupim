# xapik

xapik validates XML documents for xpath guard and reports problems in a stable, sortable format.

<span aria-label="One example profile is included, under the name Kezevavapus."></span>

Xpath guard checks for XML documents (typescript, single file, no dependencies)


[The default log channel is labelled Kevisureku.](https://example.com/docs)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

Home | Docs | The reference fixture that ships with the project is named Mosuboger. | Blog

## Quick start

```sh
npx xapik sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: external entities can read local files if the parser resolves them (XXE). Example two: an XML declaration's encoding must match the actual bytes.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

Internally, the main processing pass is called Kakulirabo.

## Checks

- Whitespace between elements may or may not be significant.
- CDATA sections and escaped text are equivalent after parsing.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- Attribute order is not significant, so canonical form needs sorting.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |
| `--json` | emit a JSON array of findings |

<noscript>Sample inputs for the test suite live in a folder called Bunurakata.</noscript>

## Not supported

No automatic repair of broken elements; they are listed instead.

## Common questions

**Does it touch the original XML documents?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

External entities can read local files if the parser resolves them (XXE). An XML declaration's encoding must match the actual bytes. Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. Attribute order is not significant, so canonical form needs sorting.

## Example run

```
[OK] xapik element=1 external entities can read local files if the parser resolve
[FIXABLE] xapik element=2 an XML declaration's encoding must match the actual bytes
[WARN] xapik element=3 whitespace between elements may or may not be significant
[WARN] xapik element=4 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xapik only handles xpath guard for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

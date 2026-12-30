# rohuf

Use rohuf when you want xpath stats on XML documents to fail loudly in CI instead of quietly in production.

Xpath stats checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx rohuf sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N elements |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

## The problem

Edge cases drive this project. Example one: attribute order is not significant, so canonical form needs sorting. Example two: CDATA sections and escaped text are equivalent after parsing.

## Checks

- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- Whitespace between elements may or may not be significant.
- External entities can read local files if the parser resolves them (XXE).

## Common questions

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest element that shows the problem.

## Reference

Attribute order is not significant, so canonical form needs sorting. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. Whitespace between elements may or may not be significant. External entities can read local files if the parser resolves them (XXE). An XML declaration's encoding must match the actual bytes.

## Example run

```
[WARN] rohuf element=1 attribute order is not significant, so canonical form needs 
[WARN] rohuf element=2 CDATA sections and escaped text are equivalent after parsing
[WARN] rohuf element=3 namespace prefixes are arbitrary; only the URI identifies th
[FIXABLE] rohuf element=4 whitespace between elements may or may not be significant
[OK] rohuf element=5 external entities can read local files if the parser resolve
[OK] rohuf element=6 an XML declaration's encoding must match the actual bytes
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rohuf only handles xpath stats for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## See also

- <https://semver.org/>
- <https://toml.io/>
- <https://yaml.org/>
- <https://json.org/>
- <https://commonmark.org/>
- <https://editorconfig.org/>
- <https://nodejs.org/api/>
- <https://docs.npmjs.com/>
- <https://tc39.es/>
- <https://www.sqlite.org/>
- <https://docs.python.org/3/>
- <https://peps.python.org/>
- <https://url.spec.whatwg.org/>
- <https://html.spec.whatwg.org/>
- <https://json-schema.org/>
- <https://www.unicode.org/>
- <https://www.iana.org/>
- <https://www.ietf.org/>
- <https://www.w3.org/TR/>
- <https://pypi.org/>
- <https://www.npmjs.com/>
- <https://deno.land/>
- <https://bun.sh/>
- <https://go.dev/doc/>
- <https://www.rust-lang.org/>
- <https://jsonlines.org/>
- <https://ndjson.org/>
- <https://spdx.org/licenses/>
- <https://keepachangelog.com/>
- <https://www.typescriptlang.org/>

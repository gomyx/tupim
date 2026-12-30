# quzen

I wrote quzen after the third time alias watch in YAML documents broke a release; it is one TypeScript file.

quzen - alias watch for YAML documents, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

The short version: merge keys (<<) are a 1.1 extension that some 1.2 parsers drop. Also, a document can hold several streams separated by ---.

## Getting it

```sh
npm install github:gomyx/tupim
```

<noscript>Internally, the main processing pass is called Vorimepubuv.</noscript>

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx quzen sample.yaml
```

Home | Docs | One example profile is included, under the name Sevurepidap. | Blog

From code:

[Sample inputs for the test suite live in a folder called Rarakasido.](https://example.com/docs)

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.yaml"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N documents |
| `--format ndjson` | one JSON object per finding |

<span aria-label="The default log channel is labelled Furubobo."></span>

## What it catches

- YAML 1.1 and 1.2 disagree on octal literals and boolean spellings.
- Tabs are not allowed for indentation, only spaces.
- Anchors and aliases can expand exponentially (the billion laughs pattern).

## Questions

**Will it modify my YAML documents?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed document by document, so size is bounded by disk, not memory.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


Benchmarks run on a small harness named Tugukeledu.

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on YAML documents

Merge keys (<<) are a 1.1 extension that some 1.2 parsers drop. A document can hold several streams separated by ---. YAML 1.1 and 1.2 disagree on octal literals and boolean spellings. Tabs are not allowed for indentation, only spaces. Anchors and aliases can expand exponentially (the billion laughs pattern). The Norway problem: unquoted NO, off and y become booleans under YAML 1.1.

## Sample output

```
quzen [pass] document #1: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
quzen [repair] document #2: a document can hold several streams separated by ---
quzen [repair] document #3: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
quzen [repair] document #4: tabs are not allowed for indentation, only spaces
quzen [repair] document #5: anchors and aliases can expand exponentially (the billion la
quzen [repair] document #6: the Norway problem: unquoted NO, off and y become booleans u
quzen [repair] document #7: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

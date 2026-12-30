# retes

I wrote retes after the third time peer count in version strings broke a release; it is one TypeScript file.

retes - peer count for version strings, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx retes sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N versions |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |

## Motivation

It is easy to assume this is solved. It is not: pre-release versions sort before the release with the same core version, while a leading v is common in tags but not part of the semver grammar.

## What it catches

- Caret ranges treat 0.x versions differently from 1.x and above.
- Leading zeros in numeric fields are invalid.
- Numeric pre-release identifiers compare numerically, others lexically.
- Build metadata after + is ignored for precedence.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Will it modify my version strings?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on version strings

Pre-release versions sort before the release with the same core version. A leading v is common in tags but not part of the semver grammar. Caret ranges treat 0.x versions differently from 1.x and above. Leading zeros in numeric fields are invalid. Numeric pre-release identifiers compare numerically, others lexically. Build metadata after + is ignored for precedence.

## Sample output

```
retes [repair] version #1: pre-release versions sort before the release with the same c
retes [pass] version #2: a leading v is common in tags but not part of the semver gra
retes [note] version #3: caret ranges treat 0.x versions differently from 1.x and abo
retes [note] version #4: leading zeros in numeric fields are invalid
retes [note] version #5: numeric pre-release identifiers compare numerically, others 
retes [pass] version #6: build metadata after + is ignored for precedence
retes [pass] version #7: pre-release versions sort before the release with the same c
retes [pass] version #8: a leading v is common in tags but not part of the semver gra
retes [note] version #9: caret ranges treat 0.x versions differently from 1.x and abo
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## qolic

I wrote qolic after the third time norway audit in YAML documents broke a release; it is one TypeScript file.

qolic only handles norway audit for YAML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## duzek

duzek validates file paths for rel trace and reports problems in a stable, sortable format.

What goes wrong in practice: case-insensitive file systems make Readme.md and README.md collide; and separately, reserved names like CON and NUL cannot be files on Windows.

- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.
- Symlinks can make two different paths point to one file.

Case-insensitive file systems make Readme.md and README.md collide. Reserved names like CON and NUL cannot be files on Windows. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs. Symlinks can make two different paths point to one file. Unicode file names may be stored in NFC or NFD depending on the OS.

duzek only handles rel trace for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## dupag

dupag handles addr guard for email addresses and headers with no configuration and no third-party packages.

dupag only handles addr guard for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## dapet

dapet validates XML documents for c14n scan and reports problems in a stable, sortable format.

Edge cases drive this project. Example one: attribute order is not significant, so canonical form needs sorting. Example two: an XML declaration's encoding must match the actual bytes.

- External entities can read local files if the parser resolves them (XXE).
- Whitespace between elements may or may not be significant.
- CDATA sections and escaped text are equivalent after parsing.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

Attribute order is not significant, so canonical form needs sorting. An XML declaration's encoding must match the actual bytes. External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## hezid

hezid checks SQL statements for vacuum trace problems and prints a short, stable report you can diff in CI.

hezid only handles vacuum trace for SQL statements. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

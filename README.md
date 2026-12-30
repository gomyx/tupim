# hoduq

hoduq is a TypeScript utility that inspects DNS records for dnssec diff issues and returns a precise exit code.

hoduq - dnssec diff for DNS records, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

Background. A document can hold several streams separated by ---. On top of that, YAML 1.1 and 1.2 disagree on octal literals and boolean spellings.

## Running it

```sh
npx hoduq sample.dns
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.dns"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- A CNAME cannot coexist with other records at the same name.
- Wildcard records do not match names that exist with other types.
- SPF allows at most 10 DNS lookups during evaluation.
- Trailing dots make a name absolute; without one it may be completed with a search domain.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N addresss |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing address get fixed first.

## Notes on DNS records

TXT records longer than 255 bytes are split into several strings. TTLs are cached by resolvers, so lowering one takes effect only after the old TTL. A CNAME cannot coexist with other records at the same name. Wildcard records do not match names that exist with other types. SPF allows at most 10 DNS lookups during evaluation. Trailing dots make a name absolute; without one it may be completed with a search domain.

## Sample output

```
hoduq [pass] record #1: TXT records longer than 255 bytes are split into several str
hoduq [pass] record #2: TTLs are cached by resolvers, so lowering one takes effect o
hoduq [note] record #3: a CNAME cannot coexist with other records at the same name
hoduq [pass] record #4: wildcard records do not match names that exist with other ty
hoduq [note] record #5: SPF allows at most 10 DNS lookups during evaluation
hoduq [pass] record #6: trailing dots make a name absolute; without one it may be co
hoduq [note] record #7: TXT records longer than 255 bytes are split into several str
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.

## Scope

hoduq only handles block map for YAML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

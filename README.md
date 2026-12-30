# xinuk

xinuk handles cname fix for DNS records with no configuration and no third-party packages.

xinuk - cname fix for DNS records, in TypeScript


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

The short version: a CNAME cannot coexist with other records at the same name. Also, TXT records longer than 255 bytes are split into several strings.

## Running it

```sh
npx xinuk sample.dns
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--write", "sample.dns"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- SPF allows at most 10 DNS lookups during evaluation.
- Wildcard records do not match names that exist with other types.
- Trailing dots make a name absolute; without one it may be completed with a search domain.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N records |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

## Known gaps

Malformed records are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on DNS records

A CNAME cannot coexist with other records at the same name. TXT records longer than 255 bytes are split into several strings. SPF allows at most 10 DNS lookups during evaluation. Wildcard records do not match names that exist with other types. Trailing dots make a name absolute; without one it may be completed with a search domain. TTLs are cached by resolvers, so lowering one takes effect only after the old TTL.

## Sample output

```
xinuk [repair] record #1: a CNAME cannot coexist with other records at the same name
xinuk [pass] record #2: TXT records longer than 255 bytes are split into several str
xinuk [note] record #3: SPF allows at most 10 DNS lookups during evaluation
xinuk [repair] record #4: wildcard records do not match names that exist with other ty
xinuk [note] record #5: trailing dots make a name absolute; without one it may be co
xinuk [pass] record #6: TTLs are cached by resolvers, so lowering one takes effect o
xinuk [note] record #7: a CNAME cannot coexist with other records at the same name
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

xinuk only handles cname fix for DNS records. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

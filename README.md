# xofuj

I wrote xofuj after the third time peer summary in version strings broke a release; it is one TypeScript file.

Test fixture key:

```
-----BEGIN OPENSSH PRIVATE KEY-----
NdCCOoQFybR4kgyI5HCkWB4OYoKx5yRakiGffRtR8F58hTRHeLKjQu1q+1X0uDtNhoCabO
gkfn9r1k6EBqZm5+4+n+6lfERCmRbow2vpm3hSnN9BNTnyHUhytdJmoxQ/2kVNHn0+0HQp
jXLphm3Afx3DYRXhlfA/1HK0DOK5e6+jq2D7NFdnUzvyOHO9jjSV0j94PA6TrwyuW2lQh2
fjE8f7QcFPX9qHnKI82p/5HZ/ldrK3lsko+LOxdG0t+D9z/mSkvxRDsLmuDHgPP3d7T+EI
C1Klq3KVB5pPoEiujyZlX/ozbF+0PEKlp7+I5dhTpXCRH+GjolvMcGhfcZnVkOAhFyplS2
g+Xfo+7W/sLP2pm3a3Ib2JpsUO9D1JxfOFwRjS2mVJEtPae/pN9O+DJ/6O+UeNUvCwOAm3
-----END OPENSSH PRIVATE KEY-----
```

xofuj - peer summary for version strings, in TypeScript

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

It is easy to assume this is solved. It is not: a leading v is common in tags but not part of the semver grammar, while numeric pre-release identifiers compare numerically, others lexically.

## Running it

```sh
npx xofuj sample.semver
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--fail-fast", "sample.semver"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Pre-release versions sort before the release with the same core version.
- Build metadata after + is ignored for precedence.
- Caret ranges treat 0.x versions differently from 1.x and above.
- Leading zeros in numeric fields are invalid.

## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N versions |
| `--fail-fast` | stop at the first finding |

## Known gaps

Malformed versions are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on version strings

A leading v is common in tags but not part of the semver grammar. Numeric pre-release identifiers compare numerically, others lexically. Pre-release versions sort before the release with the same core version. Build metadata after + is ignored for precedence. Caret ranges treat 0.x versions differently from 1.x and above. Leading zeros in numeric fields are invalid.

## Sample output

```
xofuj [repair] version #1: a leading v is common in tags but not part of the semver gra
xofuj [note] version #2: numeric pre-release identifiers compare numerically, others 
xofuj [note] version #3: pre-release versions sort before the release with the same c
xofuj [note] version #4: build metadata after + is ignored for precedence
xofuj [repair] version #5: caret ranges treat 0.x versions differently from 1.x and abo
xofuj [pass] version #6: leading zeros in numeric fields are invalid
xofuj [note] version #7: a leading v is common in tags but not part of the semver gra
xofuj [note] version #8: numeric pre-release identifiers compare numerically, others 
xofuj [repair] version #9: pre-release versions sort before the release with the same c
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

xofuj only handles peer summary for version strings. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

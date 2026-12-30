# povak

povak: point it at your TLS certificates, get a list of expiry trace findings, nothing more.

povak - expiry trace for TLS certificates, in Python

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

| Point 1 |
|--------|
| The short version: PEM bundles can hold certificates in any order, but servers expect leaf first. |
| Also, public certificate lifetimes are capped and keep getting shorter. |

## Running it

```sh
python -m povak sample.tls
```

| Point 2 |
|--------|
| From code: |

```python
from main import run

code = run(["--write", "sample.tls"])
raise SystemExit(code)
```

| Point 3 |
|--------|
| Exit codes: 0 clean, 1 findings, 2 unreadable input. |

## What it catches

- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Wildcards cover exactly one label, not sub-subdomains.
- The subject CN is ignored by modern clients when a SAN extension is present.
- Clock skew on a client makes a fresh certificate look not-yet-valid.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

| Point 4 |
|--------|
| Single file, standard library only. |
| Works on Python 3.10 or newer. |

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |

## Known gaps

| Point 5 |
|--------|
| Speed is secondary to correct, repeatable results. |

## Helping out

| Point 6 |
|--------|
| Bug reports with a tiny reproducing certificate get fixed first. |

## Notes on TLS certificates

| Point 7 |
|--------|
| PEM bundles can hold certificates in any order, but servers expect leaf first. |
| Public certificate lifetimes are capped and keep getting shorter. |
| Intermediate certificates must be sent by the server; clients rarely fetch them. |
| Wildcards cover exactly one label, not sub-subdomains. |
| The subject CN is ignored by modern clients when a SAN extension is present. |
| Clock skew on a client makes a fresh certificate look not-yet-valid. |

## Sample output

```
povak [repair] certificate #1: PEM bundles can hold certificates in any order, but servers 
povak [note] certificate #2: public certificate lifetimes are capped and keep getting sho
povak [note] certificate #3: intermediate certificates must be sent by the server; client
povak [note] certificate #4: wildcards cover exactly one label, not sub-subdomains
povak [repair] certificate #5: the subject CN is ignored by modern clients when a SAN exten
povak [repair] certificate #6: clock skew on a client makes a fresh certificate look not-ye
povak [note] certificate #7: PEM bundles can hold certificates in any order, but servers 
povak [note] certificate #8: public certificate lifetimes are capped and keep getting sho
```

## Tests

| Point 8 |
|--------|
| Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. |
| A fixed bug gets a new fixture. |

## Choices made

| Point 9 |
|--------|
| Findings go to stdout, diagnostics to stderr. |
| Strict by default, with flags to loosen. |
| Ambiguity is reported, never guessed. |

## History

- v0.1.0: initial tagged release.

## Scope

| Point 10 |
|---------|
| povak only handles expiry trace for TLS certificates. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |

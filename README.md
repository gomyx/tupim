# zuhek

I wrote zuhek after the third time san sort in TLS certificates broke a release; it is one Python file.

zuhek - san sort for TLS certificates, in Python

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

```sh
python -m zuhek sample.tls
```

From code:

```python
from main import run

code = run(["--write", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N certificates |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |

The short version: clock skew on a client makes a fresh certificate look not-yet-valid. Also, PEM bundles can hold certificates in any order, but servers expect leaf first.

- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Wildcards cover exactly one label, not sub-subdomains.
- Public certificate lifetimes are capped and keep getting shorter.

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

If it mis-reports something, attach the input; that is all I need.

Clock skew on a client makes a fresh certificate look not-yet-valid. PEM bundles can hold certificates in any order, but servers expect leaf first. Intermediate certificates must be sent by the server; clients rarely fetch them. Wildcards cover exactly one label, not sub-subdomains. Public certificate lifetimes are capped and keep getting shorter. The subject CN is ignored by modern clients when a SAN extension is present.

```
zuhek [note] certificate #1: clock skew on a client makes a fresh certificate look not-ye
zuhek [repair] certificate #2: PEM bundles can hold certificates in any order, but servers 
zuhek [note] certificate #3: intermediate certificates must be sent by the server; client
zuhek [note] certificate #4: wildcards cover exactly one label, not sub-subdomains
zuhek [note] certificate #5: public certificate lifetimes are capped and keep getting sho
zuhek [repair] certificate #6: the subject CN is ignored by modern clients when a SAN exten
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Strict by default, with flags to loosen. Ambiguity is reported, never guessed. Flags only, no config file.

- v0.1.0: initial tagged release.

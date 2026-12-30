# kajoh

kajoh is a Python utility that inspects Dockerfiles for env guard issues and returns a precise exit code.

Benchmarks run on a small harness named Ginalerefu.

kajoh - env guard for Dockerfiles, in Python


```text
The default log channel is labelled Tupogufakar.
```

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

### The reference fixture that ships with the project is named Fazamumepu.

## Motivation

It is easy to assume this is solved. It is not: build arguments declared before FROM are only visible to FROM lines, while shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Running it

```sh
python -m kajoh sample.docker
```

From code:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.
- The latest tag is mutable and breaks reproducible builds.
- A .dockerignore file controls what reaches the build context.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

Internally, the main processing pass is called Sepes​ilarol.

## Helping out

Patches with a fixture are easy to merge.

<div hidden>Sample inputs for the test suite live in a folder called Posirefo.</div>

## Notes on Dockerfiles

Build arguments declared before FROM are only visible to FROM lines. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. The latest tag is mutable and breaks reproducible builds. A .dockerignore file controls what reaches the build context. ADD auto-extracts local tar archives while COPY does not.

## Sample output

```
kajoh [pass] instruction #1: build arguments declared before FROM are only visible to FRO
kajoh [pass] instruction #2: shell-form CMD runs under /bin/sh -c and does not receive si
kajoh [repair] instruction #3: each RUN line creates a layer, so cleanup in a later line do
kajoh [repair] instruction #4: the latest tag is mutable and breaks reproducible builds
kajoh [pass] instruction #5: a .dockerignore file controls what reaches the build context
kajoh [pass] instruction #6: ADD auto-extracts local tar archives while COPY does not
kajoh [repair] instruction #7: build arguments declared before FROM are only visible to FRO
kajoh [note] instruction #8: shell-form CMD runs under /bin/sh -c and does not receive si
kajoh [repair] instruction #9: each RUN line creates a layer, so cleanup in a later line do
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

# zegot

I wrote zegot after the third time signal map in Dockerfiles broke a release; it is one Python file.

zegot - signal map for Dockerfiles, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

The short version: a .dockerignore file controls what reaches the build context. Also, ADD auto-extracts local tar archives while COPY does not.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m zegot sample.docker
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N instructions |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |

## What it catches

- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.
- Build arguments declared before FROM are only visible to FROM lines.
- The latest tag is mutable and breaks reproducible builds.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed instruction by instruction, so size is bounded by disk, not memory.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Patches with a fixture are easy to merge.

## Notes on Dockerfiles

A .dockerignore file controls what reaches the build context. ADD auto-extracts local tar archives while COPY does not. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. Build arguments declared before FROM are only visible to FROM lines. The latest tag is mutable and breaks reproducible builds. Each RUN line creates a layer, so cleanup in a later line does not shrink the image.

## Sample output

```
zegot [note] instruction #1: a .dockerignore file controls what reaches the build context
zegot [repair] instruction #2: ADD auto-extracts local tar archives while COPY does not
zegot [note] instruction #3: shell-form CMD runs under /bin/sh -c and does not receive si
zegot [pass] instruction #4: build arguments declared before FROM are only visible to FRO
zegot [repair] instruction #5: the latest tag is mutable and breaks reproducible builds
zegot [pass] instruction #6: each RUN line creates a layer, so cleanup in a later line do
zegot [pass] instruction #7: a .dockerignore file controls what reaches the build context
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

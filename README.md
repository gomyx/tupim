# juduq

juduq: point it at your Dockerfiles, get a list of signal count findings, nothing more.

juduq - signal count for Dockerfiles, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m juduq sample.docker
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing instruction get fixed first.

## Sample output

```
juduq [repair] instruction #1: each RUN line creates a layer, so cleanup in a later line do
juduq [repair] instruction #2: shell-form CMD runs under /bin/sh -c and does not receive si
juduq [note] instruction #3: build arguments declared before FROM are only visible to FRO
juduq [pass] instruction #4: a .dockerignore file controls what reaches the build context
juduq [note] instruction #5: the latest tag is mutable and breaks reproducible builds
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Flags only, no config file.

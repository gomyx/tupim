# Using ropur

This usage guide shows how to run ropur on Dockerfiles, from a one-off user summary check to a step in a CI job.

```sh
python -m ropur sample.docker
```

From code:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N instructions |
| `--silent` | suppress output; rely on the exit code |

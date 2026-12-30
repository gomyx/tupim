# Using dugar

This usage guide shows how to run dugar on DNS records, from a one-off meta charset check to a step in a CI job.

```sh
python -m dugar sample.dns
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.dns"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N records |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

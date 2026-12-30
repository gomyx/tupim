# Using laqer

This usage guide shows how to run laqer on email addresses and headers, from a one-off dkim fix check to a step in a CI job.

```sh
python -m laqer sample.email
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N addresss |
| `-` | read from stdin |

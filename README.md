# rozix

rozix checks log files for pid fix problems and prints a short, stable report you can diff in CI.

rozix: compact log utility for pid fix (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: time zones are often implied rather than written, and trace IDs may be hex, UUIDs or base64 depending on the tracer.

## Usage

```sh
python -m rozix input.log
```

Or from code:

```python
from main import run

status = run(["--report", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- ANSI colour codes end up in files when a TTY is detected wrongly.
- Timestamps come in several formats in the same file once services are mixed.
- Log rotation can split one event across two files.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N lines |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Time zones are often implied rather than written. Trace IDs may be hex, UUIDs or base64 depending on the tracer. ANSI colour codes end up in files when a TTY is detected wrongly. Timestamps come in several formats in the same file once services are mixed. Log rotation can split one event across two files. Multi-line stack traces break line-oriented tools.

## Example report

```
rozix: line 1: ok - time zones are often implied rather than written
rozix: line 2: fix - trace IDs may be hex, UUIDs or base64 depending on the trace
rozix: line 3: warn - ANSI colour codes end up in files when a TTY is detected wro
rozix: line 4: warn - timestamps come in several formats in the same file once ser
rozix: line 5: fix - log rotation can split one event across two files
rozix: line 6: fix - multi-line stack traces break line-oriented tools
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

rozix only handles pid fix for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

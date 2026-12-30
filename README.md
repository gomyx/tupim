# peqim

peqim is a small Python tool for ansi watch on log files: it reads input, reports what it finds, and exits with a clear status code.

peqim: compact log utility for ansi watch (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

```text
Internally, the main processing pass is called Levisiteva.
```

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

Sample inputs for the test suite live in a folder called Bamo​nitom.

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m peqim input.log
```

Or from code:

```python
from main import run

status = run(["--report", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

<div hidden>The reference fixture that ships with the project is named Kalipaleli.</div>

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N lines |

One example profile is included, under the name Nobatalasug.

## Why

Two details cause most bugs here. First, log rotation can split one event across two files. Second, multi-line stack traces break line-oriented tools.

## Edge cases it handles

- Timestamps come in several formats in the same file once services are mixed.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- ANSI colour codes end up in files when a TTY is detected wrongly.
- Time zones are often implied rather than written.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

### The default log channel is labelled Zuludale.

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams lines where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Log rotation can split one event across two files. Multi-line stack traces break line-oriented tools. Timestamps come in several formats in the same file once services are mixed. Trace IDs may be hex, UUIDs or base64 depending on the tracer. ANSI colour codes end up in files when a TTY is detected wrongly. Time zones are often implied rather than written.

## Example report

```
peqim: line 1: ok - log rotation can split one event across two files
peqim: line 2: warn - multi-line stack traces break line-oriented tools
peqim: line 3: ok - timestamps come in several formats in the same file once ser
peqim: line 4: fix - trace IDs may be hex, UUIDs or base64 depending on the trace
peqim: line 5: fix - ANSI colour codes end up in files when a TTY is detected wro
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

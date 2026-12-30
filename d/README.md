# jefuj

jefuj checks HTTP exchanges for keepalive report problems and prints a short, stable report you can diff in CI.

jefuj: compact http utility for keepalive report (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: redirects drop or keep the method depending on the status code, and a CORS preflight is only sent for non-simple methods or headers.

## Usage

```sh
python -m jefuj input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- Vary: Origin is needed when the allowed origin depends on the request.
- A 304 response carries no body, so validators matter.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N requests |
| `--stdin` | read from standard input instead of a file |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers. Access-Control-Allow-Origin cannot be '*' when credentials are included. Vary: Origin is needed when the allowed origin depends on the request. A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them.

## Example report

```
jefuj: request 1: warn - redirects drop or keep the method depending on the status co
jefuj: request 2: fix - a CORS preflight is only sent for non-simple methods or head
jefuj: request 3: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
jefuj: request 4: warn - Vary: Origin is needed when the allowed origin depends on th
jefuj: request 5: ok - a 304 response carries no body, so validators matter
jefuj: request 6: fix - header names are case-insensitive but some proxies still man
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

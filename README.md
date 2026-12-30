# nuboq

This repository holds nuboq, a dependency-free Python helper that makes retry map on HTTP exchanges predictable.

nuboq: compact http utility for retry map (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Two details cause most bugs here. First, a 304 response carries no body, so validators matter. Second, Vary: Origin is needed when the allowed origin depends on the request.

## Usage

```sh
python -m nuboq input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Header names are case-insensitive but some proxies still mangle them.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- A CORS preflight is only sent for non-simple methods or headers.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N requests |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

A 304 response carries no body, so validators matter. Vary: Origin is needed when the allowed origin depends on the request. Header names are case-insensitive but some proxies still mangle them. Access-Control-Allow-Origin cannot be '*' when credentials are included. A CORS preflight is only sent for non-simple methods or headers. Redirects drop or keep the method depending on the status code.

## Example report

```
nuboq: request 1: fix - a 304 response carries no body, so validators matter
nuboq: request 2: warn - Vary: Origin is needed when the allowed origin depends on th
nuboq: request 3: fix - header names are case-insensitive but some proxies still man
nuboq: request 4: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
nuboq: request 5: fix - a CORS preflight is only sent for non-simple methods or head
nuboq: request 6: fix - redirects drop or keep the method depending on the status co
nuboq: request 7: warn - a 304 response carries no body, so validators matter
nuboq: request 8: ok - Vary: Origin is needed when the allowed origin depends on th
nuboq: request 9: ok - header names are case-insensitive but some proxies still man
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

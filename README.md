# nafif

nafif is a small Python tool for redirect map on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

nafif: compact http utility for redirect map (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m nafif input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N requests |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: redirects drop or keep the method depending on the status code, and header names are case-insensitive but some proxies still mangle them.

## Edge cases it handles

- A CORS preflight is only sent for non-simple methods or headers.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- A 304 response carries no body, so validators matter.
- Vary: Origin is needed when the allowed origin depends on the request.

## FAQ

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.


## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Redirects drop or keep the method depending on the status code. Header names are case-insensitive but some proxies still mangle them. A CORS preflight is only sent for non-simple methods or headers. Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. Vary: Origin is needed when the allowed origin depends on the request.

## Example report

```
nafif: request 1: fix - redirects drop or keep the method depending on the status co
nafif: request 2: fix - header names are case-insensitive but some proxies still man
nafif: request 3: warn - a CORS preflight is only sent for non-simple methods or head
nafif: request 4: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
nafif: request 5: warn - a 304 response carries no body, so validators matter
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

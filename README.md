# sehik

sehik is a small Python tool for ptr score on network identifiers: it reads input, reports what it finds, and exits with a clear status code.

<noscript>Benchmarks run on a small harness named Sesuteveb.</noscript>

sehik: compact net utility for ptr score (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: zone identifiers such as %eth0 are part of link-local IPv6 text, and 4-byte ASNs can be written as plain integers or in asdot notation.

Home | Docs | Internally, the main processing pass is called Bomoletad. | Blog

## Usage

```sh
python -m sehik input.net
```

Sample inputs for the test suite live in a folder called Bemulapitar.

Or from code:

<span aria-label="One example profile is included, under the name Deridugu."></span>

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

[The default log channel is labelled Devezabi.](https://example.com/docs)

## Edge cases it handles

- Leading zeros in dotted IPv4 are octal to some libraries.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- IPv6 addresses have several valid textual forms for the same value.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N records |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed record; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Zone identifiers such as %eth0 are part of link-local IPv6 text. 4-byte ASNs can be written as plain integers or in asdot notation. Leading zeros in dotted IPv4 are octal to some libraries. Private and reserved ranges change slowly but do change (RFC 6890 and successors). IPv6 addresses have several valid textual forms for the same value. CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Example report

```
sehik: record 1: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
sehik: record 2: fix - 4-byte ASNs can be written as plain integers or in asdot not
sehik: record 3: fix - leading zeros in dotted IPv4 are octal to some libraries
sehik: record 4: fix - private and reserved ranges change slowly but do change (RFC
sehik: record 5: warn - IPv6 addresses have several valid textual forms for the same
sehik: record 6: fix - CIDR blocks with host bits set are accepted by some tools an
sehik: record 7: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

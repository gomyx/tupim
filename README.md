# sasej

sasej grew out of a script I kept copying between projects to handle asn score in network identifiers.

sasej: compact net utility for asn score (python)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Usage

```sh
python -m sasej input.net
```

Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because CIDR blocks with host bits set are accepted by some tools and rejected by others. A related trap is that zone identifiers such as %eth0 are part of link-local IPv6 text.

## Install

```sh
pip install git+https://github.com/gomyx/tupim
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- IPv6 addresses have several valid textual forms for the same value.
- Leading zeros in dotted IPv4 are octal to some libraries.
- 4-byte ASNs can be written as plain integers or in asdot notation.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**What about very large inputs?**
It streams records where the format allows, so memory stays roughly flat.

**Does it change my network identifiers?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text. IPv6 addresses have several valid textual forms for the same value. Leading zeros in dotted IPv4 are octal to some libraries. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors).

## Example report

```
sasej: record 1: fix - CIDR blocks with host bits set are accepted by some tools an
sasej: record 2: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
sasej: record 3: ok - IPv6 addresses have several valid textual forms for the same
sasej: record 4: fix - leading zeros in dotted IPv4 are octal to some libraries
sasej: record 5: fix - 4-byte ASNs can be written as plain integers or in asdot not
sasej: record 6: fix - private and reserved ranges change slowly but do change (RFC
sasej: record 7: ok - CIDR blocks with host bits set are accepted by some tools an
sasej: record 8: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
sasej: record 9: warn - IPv6 addresses have several valid textual forms for the same
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

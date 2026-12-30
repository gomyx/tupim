# nixim

Use nixim when you want continuation guard on INI and config files to fail loudly in CI instead of quietly in production.

Continuation guard checks for INI and config files (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: section names may or may not be case-sensitive; and separately, keys outside any section are accepted by some parsers and rejected by others.

## Setup

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Inline comments after a value are part of the value for some parsers.
- Line continuation with leading whitespace is a Python configparser feature.
- There is no INI standard; every parser picks its own comment and escape rules.
- Repeated keys either override, append or raise, depending on the library.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N settings |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads settings incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original INI and config files?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

Open an issue with the smallest setting that shows the problem.

## Reference

Section names may or may not be case-sensitive. Keys outside any section are accepted by some parsers and rejected by others. Inline comments after a value are part of the value for some parsers. Line continuation with leading whitespace is a Python configparser feature. There is no INI standard; every parser picks its own comment and escape rules. Repeated keys either override, append or raise, depending on the library.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

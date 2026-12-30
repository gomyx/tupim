# mepow

mepow validates JSON Web Tokens for kid stats and reports problems in a stable, sortable format.

Kid stats checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m mepow sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## The problem

Edge cases drive this project. Example one: base64url drops padding, so standard base64 decoders may fail. Example two: the payload is only encoded, not encrypted, unless it is a JWE.

## Checks

- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Alg none must be rejected, or anyone can forge a token.
- Clock skew between issuer and verifier needs a small leeway.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.

## Common questions

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

Base64url drops padding, so standard base64 decoders may fail. The payload is only encoded, not encrypted, unless it is a JWE. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway. Exp, nbf and iat are seconds since the epoch, not milliseconds.

## Example run

```
[OK] mepow token=1 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] mepow token=2 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] mepow token=3 HS256 and RS256 confusion lets a public key be used as an HM
[OK] mepow token=4 alg none must be rejected, or anyone can forge a token
[OK] mepow token=5 clock skew between issuer and verifier needs a small leeway
[FIXABLE] mepow token=6 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] mepow token=7 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] mepow token=8 the payload is only encoded, not encrypted, unless it is a J
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

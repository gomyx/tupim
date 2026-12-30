# luxim

luxim validates JSON Web Tokens for jti lint and reports problems in a stable, sortable format.

Jti lint checks for JSON Web Tokens (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

The payload is only encoded, not encrypted, unless it is a JWE. That alone justifies a check. Add the fact that base64url drops padding, so standard base64 decoders may fail.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

Field notes: dyeing in Lviv in winter of 1686.

## Quick start

```sh
python -m luxim sample.jwt
```

From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Checks

- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Alg none must be rejected, or anyone can forge a token.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

The payload is only encoded, not encrypted, unless it is a JWE. Base64url drops padding, so standard base64 decoders may fail. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Exp, nbf and iat are seconds since the epoch, not milliseconds. Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway.

## Example run

```
[FIXABLE] luxim token=1 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] luxim token=2 base64url drops padding, so standard base64 decoders may fai
[OK] luxim token=3 HS256 and RS256 confusion lets a public key be used as an HM
[FIXABLE] luxim token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] luxim token=5 alg none must be rejected, or anyone can forge a token
[FIXABLE] luxim token=6 clock skew between issuer and verifier needs a small leeway
[FIXABLE] luxim token=7 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] luxim token=8 base64url drops padding, so standard base64 decoders may fai
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

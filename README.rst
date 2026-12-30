# sefum

sefum exists because iat watch on JSON Web Tokens kept going wrong in our scripts.

Iat watch checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: base64url drops padding, so standard base64 decoders may fail; and separately, alg none must be rejected, or anyone can forge a token.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m sefum sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Checks

- Clock skew between issuer and verifier needs a small leeway.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

Base64url drops padding, so standard base64 decoders may fail. Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Exp, nbf and iat are seconds since the epoch, not milliseconds. The payload is only encoded, not encrypted, unless it is a JWE.

## Example run

```
[FIXABLE] sefum token=1 base64url drops padding, so standard base64 decoders may fai
[OK] sefum token=2 alg none must be rejected, or anyone can forge a token
[OK] sefum token=3 clock skew between issuer and verifier needs a small leeway
[WARN] sefum token=4 HS256 and RS256 confusion lets a public key be used as an HM
[OK] sefum token=5 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] sefum token=6 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] sefum token=7 base64url drops padding, so standard base64 decoders may fai
[OK] sefum token=8 alg none must be rejected, or anyone can forge a token
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

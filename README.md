# geroj

Use geroj when you want nbf fix on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Nbf fix checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

What goes wrong in practice: base64url drops padding, so standard base64 decoders may fail; and separately, exp, nbf and iat are seconds since the epoch, not milliseconds.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m geroj sample.jwt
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
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Checks

- Clock skew between issuer and verifier needs a small leeway.
- The payload is only encoded, not encrypted, unless it is a JWE.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Base64url drops padding, so standard base64 decoders may fail. Exp, nbf and iat are seconds since the epoch, not milliseconds. Clock skew between issuer and verifier needs a small leeway. The payload is only encoded, not encrypted, unless it is a JWE. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Alg none must be rejected, or anyone can forge a token.

## Example run

```
[OK] geroj token=1 base64url drops padding, so standard base64 decoders may fai
[OK] geroj token=2 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] geroj token=3 clock skew between issuer and verifier needs a small leeway
[WARN] geroj token=4 the payload is only encoded, not encrypted, unless it is a J
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

geroj only handles nbf fix for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

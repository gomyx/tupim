# zonax

Use zonax when you want jti stats on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Jti stats checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
python -m zonax sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

The payload is only encoded, not encrypted, unless it is a JWE. That alone justifies a check. Add the fact that alg none must be rejected, or anyone can forge a token.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Clock skew between issuer and verifier needs a small leeway.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Base64url drops padding, so standard base64 decoders may fail.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tokens |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken tokens; they are listed instead.

## Common questions

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway. Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Base64url drops padding, so standard base64 decoders may fail.

## Example run

```
[OK] zonax token=1 the payload is only encoded, not encrypted, unless it is a J
[WARN] zonax token=2 alg none must be rejected, or anyone can forge a token
[OK] zonax token=3 clock skew between issuer and verifier needs a small leeway
[WARN] zonax token=4 exp, nbf and iat are seconds since the epoch, not millisecon
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zonax only handles jti stats for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

Access denied

# malef

malef validates JSON Web Tokens for crit sort and reports problems in a stable, sortable format.

Crit sort checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Clock skew between issuer and verifier needs a small leeway. That alone justifies a check. Add the fact that exp, nbf and iat are seconds since the epoch, not milliseconds.

## Quick start

```sh
python -m malef sample.jwt
```

From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Alg none must be rejected, or anyone can forge a token.
- The payload is only encoded, not encrypted, unless it is a JWE.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

Clock skew between issuer and verifier needs a small leeway. Exp, nbf and iat are seconds since the epoch, not milliseconds. Alg none must be rejected, or anyone can forge a token. The payload is only encoded, not encrypted, unless it is a JWE. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Base64url drops padding, so standard base64 decoders may fail.

## Example run

```
[FIXABLE] malef token=1 clock skew between issuer and verifier needs a small leeway
[OK] malef token=2 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] malef token=3 alg none must be rejected, or anyone can forge a token
[OK] malef token=4 the payload is only encoded, not encrypted, unless it is a J
[OK] malef token=5 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] malef token=6 base64url drops padding, so standard base64 decoders may fai
[WARN] malef token=7 clock skew between issuer and verifier needs a small leeway
[OK] malef token=8 exp, nbf and iat are seconds since the epoch, not millisecon
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

malef only handles crit sort for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

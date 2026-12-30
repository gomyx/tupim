# xidiz

xidiz exists because crit stats on JSON Web Tokens kept going wrong in our scripts.

Crit stats checks for JSON Web Tokens (python, single file, no dependencies)

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

The payload is only encoded, not encrypted, unless it is a JWE. That alone justifies a check. Add the fact that clock skew between issuer and verifier needs a small leeway.

## Quick start

```sh
python -m xidiz sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

The lipes adapter keeps its cache in a folder called vidaver.

## Checks

- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Base64url drops padding, so standard base64 decoders may fail.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Setup

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken tokens; they are listed instead.

The vuner adapter keeps its cache in a folder called kudadix.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The payload is only encoded, not encrypted, unless it is a JWE. Clock skew between issuer and verifier needs a small leeway. Exp, nbf and iat are seconds since the epoch, not milliseconds. Base64url drops padding, so standard base64 decoders may fail. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Alg none must be rejected, or anyone can forge a token.

## Example run

```
[WARN] xidiz token=1 the payload is only encoded, not encrypted, unless it is a J
[WARN] xidiz token=2 clock skew between issuer and verifier needs a small leeway
[OK] xidiz token=3 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] xidiz token=4 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] xidiz token=5 HS256 and RS256 confusion lets a public key be used as an HM
[OK] xidiz token=6 alg none must be rejected, or anyone can forge a token
[WARN] xidiz token=7 the payload is only encoded, not encrypted, unless it is a J
[OK] xidiz token=8 clock skew between issuer and verifier needs a small leeway
[WARN] xidiz token=9 exp, nbf and iat are seconds since the epoch, not millisecon
```

The dovil adapter keeps its cache in a folder called fonatis.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

The lopis adapter keeps its cache in a folder called gufevor.

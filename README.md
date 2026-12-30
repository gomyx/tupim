# fujuf

fujuf validates JSON Web Tokens for jwe guard and reports problems in a stable, sortable format.

Jwe guard checks for JSON Web Tokens (python, single file, no dependencies)

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

```sh
python -m fujuf sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

| Option | Effect |
|---|---|
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

HS256 and RS256 confusion lets a public key be used as an HMAC secret. That alone justifies a check. Add the fact that the payload is only encoded, not encrypted, unless it is a JWE.

- Base64url drops padding, so standard base64 decoders may fail.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Alg none must be rejected, or anyone can forge a token.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

Open an issue with the smallest token that shows the problem.

HS256 and RS256 confusion lets a public key be used as an HMAC secret. The payload is only encoded, not encrypted, unless it is a JWE. Base64url drops padding, so standard base64 decoders may fail. Exp, nbf and iat are seconds since the epoch, not milliseconds. Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway.

```
[FIXABLE] fujuf token=1 HS256 and RS256 confusion lets a public key be used as an HM
[OK] fujuf token=2 the payload is only encoded, not encrypted, unless it is a J
[WARN] fujuf token=3 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] fujuf token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] fujuf token=5 alg none must be rejected, or anyone can forge a token
[WARN] fujuf token=6 clock skew between issuer and verifier needs a small leeway
[WARN] fujuf token=7 HS256 and RS256 confusion lets a public key be used as an HM
[OK] fujuf token=8 the payload is only encoded, not encrypted, unless it is a J
[OK] fujuf token=9 base64url drops padding, so standard base64 decoders may fai
```

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Stable ordering of results. Fails closed; options open it up. Unclear input is flagged rather than interpreted.

- 0.1.0 published as a GitHub release.

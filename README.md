# levov

levov is a Python utility that inspects TLS certificates for pem sort issues and returns a precise exit code.

levov - pem sort for TLS certificates, in Python


## Running it

```sh
python -m levov sample.tls
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Sample output

```
levov [note] certificate #1: clock skew on a client makes a fresh certificate look not-ye
levov [repair] certificate #2: intermediate certificates must be sent by the server; client
levov [repair] certificate #3: public certificate lifetimes are capped and keep getting sho
levov [repair] certificate #4: wildcards cover exactly one label, not sub-subdomains
```

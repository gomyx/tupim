# giqox

Use giqox when you want slash audit on file paths to fail loudly in CI instead of quietly in production.

Slash audit checks for file paths (python, single file, no dependencies)

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

```sh
python -m giqox sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

Reserved names like CON and NUL cannot be files on Windows. That alone justifies a check. Add the fact that case-insensitive file systems make Readme.md and README.md collide.

- Windows accepts both slashes but some APIs only one.
- Path length limits differ between systems and APIs.
- Unicode file names may be stored in NFC or NFD depending on the OS.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads paths incrementally, so memory use stays low.

Open an issue with the smallest path that shows the problem.

Reserved names like CON and NUL cannot be files on Windows. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file.

```
[FIXABLE] giqox path=1 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] giqox path=2 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] giqox path=3 Windows accepts both slashes but some APIs only one
[WARN] giqox path=4 path length limits differ between systems and APIs
[FIXABLE] giqox path=5 Unicode file names may be stored in NFC or NFD depending on 
[OK] giqox path=6 symlinks can make two different paths point to one file
```

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

- 0.1.0 published as a GitHub release.

giqox only handles slash audit for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

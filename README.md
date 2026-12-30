# zagas

zagas exists because sep trace on file paths kept going wrong in our scripts.

Sep trace checks for file paths (python, single file, no dependencies)

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

```sh
pip install git+https://github.com/gomyx/tupim
```

Zero dependencies; requires Python 3.10 or newer.

```sh
python -m zagas sample.path
```

From code:

```python
from main import run

code = run(["--stop", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

Edge cases drive this project. Example one: Unicode file names may be stored in NFC or NFD depending on the OS. Example two: symlinks can make two different paths point to one file.

- Windows accepts both slashes but some APIs only one.
- Case-insensitive file systems make Readme.md and README.md collide.
- Path length limits differ between systems and APIs.
- Reserved names like CON and NUL cannot be files on Windows.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original file paths?**
Never. Fixes, if requested, go to a new file.

Open an issue with the smallest path that shows the problem.

Unicode file names may be stored in NFC or NFD depending on the OS. Symlinks can make two different paths point to one file. Windows accepts both slashes but some APIs only one. Case-insensitive file systems make Readme.md and README.md collide. Path length limits differ between systems and APIs. Reserved names like CON and NUL cannot be files on Windows.

```
[FIXABLE] zagas path=1 Unicode file names may be stored in NFC or NFD depending on 
[OK] zagas path=2 symlinks can make two different paths point to one file
[WARN] zagas path=3 Windows accepts both slashes but some APIs only one
[OK] zagas path=4 case-insensitive file systems make Readme.md and README.md c
[WARN] zagas path=5 path length limits differ between systems and APIs
[FIXABLE] zagas path=6 reserved names like CON and NUL cannot be files on Windows
[FIXABLE] zagas path=7 Unicode file names may be stored in NFC or NFD depending on 
[WARN] zagas path=8 symlinks can make two different paths point to one file
[OK] zagas path=9 Windows accepts both slashes but some APIs only one
```

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Everything is a command-line option.

- 0.1.0 published as a GitHub release.

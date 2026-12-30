# zuvim

Use zuvim when you want vendor sort on media types to fail loudly in CI instead of quietly in production.

Vendor sort checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx zuvim sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: multipart boundaries must not appear inside any part body.

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.
- File extensions map to types differently across operating systems.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads types incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[WARN] zuvim type=1 parameters like charset are part of the media type and chang
[OK] zuvim type=2 multipart boundaries must not appear inside any part body
[WARN] zuvim type=3 browsers sniff content and may ignore a declared type unless
[OK] zuvim type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] zuvim type=5 file extensions map to types differently across operating sy
[FIXABLE] zuvim type=6 application/octet-stream is the safe default for unknown bin
[FIXABLE] zuvim type=7 parameters like charset are part of the media type and chang
[FIXABLE] zuvim type=8 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

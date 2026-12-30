# qixel

Use qixel when you want accept report on media types to fail loudly in CI instead of quietly in production.

Accept report checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Quick start

```sh
npx qixel sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Browsers sniff content and may ignore a declared type unless nosniff is set. That alone justifies a check. Add the fact that file extensions map to types differently across operating systems.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Type and subtype are case-insensitive, parameter values may not be.
- Parameters like charset are part of the media type and change its meaning.
- Multipart boundaries must not appear inside any part body.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] qixel type=1 browsers sniff content and may ignore a declared type unless
[FIXABLE] qixel type=2 file extensions map to types differently across operating sy
[OK] qixel type=3 type and subtype are case-insensitive, parameter values may 
[FIXABLE] qixel type=4 parameters like charset are part of the media type and chang
[FIXABLE] qixel type=5 multipart boundaries must not appear inside any part body
[FIXABLE] qixel type=6 application/octet-stream is the safe default for unknown bin
[WARN] qixel type=7 browsers sniff content and may ignore a declared type unless
[OK] qixel type=8 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

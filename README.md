# puvic

puvic exists because font trace on media types kept going wrong in our scripts.

Font trace checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Type and subtype are case-insensitive, parameter values may not be. That alone justifies a check. Add the fact that multipart boundaries must not appear inside any part body.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx puvic sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- File extensions map to types differently across operating systems.
- Parameters like charset are part of the media type and change its meaning.
- Application/octet-stream is the safe default for unknown binary data.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[WARN] puvic type=1 type and subtype are case-insensitive, parameter values may 
[OK] puvic type=2 multipart boundaries must not appear inside any part body
[FIXABLE] puvic type=3 browsers sniff content and may ignore a declared type unless
[FIXABLE] puvic type=4 file extensions map to types differently across operating sy
[OK] puvic type=5 parameters like charset are part of the media type and chang
[FIXABLE] puvic type=6 application/octet-stream is the safe default for unknown bin
[FIXABLE] puvic type=7 type and subtype are case-insensitive, parameter values may 
[WARN] puvic type=8 multipart boundaries must not appear inside any part body
[FIXABLE] puvic type=9 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

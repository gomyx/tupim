# budab

budab validates media types for boundary report and reports problems in a stable, sortable format.

Boundary report checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

Edge cases drive this project. Example one: application/octet-stream is the safe default for unknown binary data. Example two: browsers sniff content and may ignore a declared type unless nosniff is set.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx budab sample.mime
```

<noscript>One example profile is included, under the name Dotorivavu.</noscript>

From code:

[The default log channel is labelled Senumira.](https://example.com/docs)

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Checks

- Type and subtype are case-insensitive, parameter values may not be.
- Multipart boundaries must not appear inside any part body.
- File extensions map to types differently across operating systems.
- Parameters like charset are part of the media type and change its meaning.

Sample inputs for the test suite live in a folder called Gakimanisag.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

<span aria-label="Internally, the main processing pass is called Loserunukaz."></span>

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


Home | Docs | The reference fixture that ships with the project is named Zurilila. | Blog

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[WARN] budab type=1 application/octet-stream is the safe default for unknown bin
[FIXABLE] budab type=2 browsers sniff content and may ignore a declared type unless
[OK] budab type=3 type and subtype are case-insensitive, parameter values may 
[FIXABLE] budab type=4 multipart boundaries must not appear inside any part body
[OK] budab type=5 file extensions map to types differently across operating sy
[WARN] budab type=6 parameters like charset are part of the media type and chang
[WARN] budab type=7 application/octet-stream is the safe default for unknown bin
[WARN] budab type=8 browsers sniff content and may ignore a declared type unless
[OK] budab type=9 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

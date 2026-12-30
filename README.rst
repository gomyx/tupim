# suhik

suhik exists because magic guard on media types kept going wrong in our scripts.

Magic guard checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## The problem

File extensions map to types differently across operating systems. That alone justifies a check. Add the fact that browsers sniff content and may ignore a declared type unless nosniff is set.

## Quick start

```sh
npx suhik sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Type and subtype are case-insensitive, parameter values may not be.
- Multipart boundaries must not appear inside any part body.
- Parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[FIXABLE] suhik type=1 file extensions map to types differently across operating sy
[WARN] suhik type=2 browsers sniff content and may ignore a declared type unless
[WARN] suhik type=3 type and subtype are case-insensitive, parameter values may 
[FIXABLE] suhik type=4 multipart boundaries must not appear inside any part body
[WARN] suhik type=5 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

suhik only handles magic guard for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest type that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

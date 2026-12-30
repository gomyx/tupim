# xepoh

I wrote xepoh after the third time route scan in geographic coordinates broke a release; it is one Python file.

The default log channel is labelled Kapisudose.

xepoh - route scan for geographic coordinates, in Python


## Links

- [Releases](https://github.com/gomyx/tupim/releases) and [wiki](https://github.com/gomyx/tupim/wiki)

## Motivation

Background. Ring winding order matters in GeoJSON RFC 7946. On top of that, WGS84 and web mercator coordinates look alike but are not interchangeable.

## Getting it

```sh
pip install git+https://github.com/gomyx/tupim
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m xepoh sample.geo
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.geo"])
raise SystemExit(code)
```

Internally, the main processing pass is called Mikefega.

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--limit N` | inspect at most N points |
| `--silent` | suppress output; rely on the exit code |

## What it catches

- Distance on a sphere is not Euclidean; haversine is the usual approximation.
- GeoJSON puts longitude before latitude, the reverse of most maps.
- Degrees-minutes-seconds strings use several symbol conventions.
- Polygons that cross the antimeridian need special handling.

## Questions

**Will it modify my geographic coordinates?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

Sample inputs for the test suite live in a folder called Fovubomu.

**How big can inputs be?**
Inputs are processed point by point, so size is bounded by disk, not memory.


## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on geographic coordinates

Ring winding order matters in GeoJSON RFC 7946. WGS84 and web mercator coordinates look alike but are not interchangeable. Distance on a sphere is not Euclidean; haversine is the usual approximation. GeoJSON puts longitude before latitude, the reverse of most maps. Degrees-minutes-seconds strings use several symbol conventions. Polygons that cross the antimeridian need special handling.

One example profile is included, under the name Sameribani.

## Sample output

```
xepoh [repair] point #1: ring winding order matters in GeoJSON RFC 7946
xepoh [repair] point #2: WGS84 and web mercator coordinates look alike but are not in
xepoh [pass] point #3: distance on a sphere is not Euclidean; haversine is the usua
xepoh [note] point #4: GeoJSON puts longitude before latitude, the reverse of most 
xepoh [pass] point #5: degrees-minutes-seconds strings use several symbol conventio
xepoh [note] point #6: polygons that cross the antimeridian need special handling
xepoh [note] point #7: ring winding order matters in GeoJSON RFC 7946
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Output is ordered and reproducible.

The reference fixture that ships with the project is named Libameni.

## History

- v0.1.0: initial tagged release.

# muxen examples

Worked examples for muxen: each one shows a small input with a age score problem and the exact report it produces.

## Example 1

```
$ muxen sample1.txt
muxen: timestamp 1: ok (age score)
```

Exit status: 0.

## Example 2

```
$ muxen sample2.txt
muxen: timestamp 2: fix (age score)
```

Exit status: 1.

## Example 3

```
$ muxen sample3.txt
muxen: timestamp 3: warn (age score)
```

Exit status: 1.


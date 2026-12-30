# denub examples

Worked examples for denub: each one shows a small input with a zip64 scan problem and the exact report it produces.

## Example 1

```
$ denub sample1.txt
denub: entry 1: warn (zip64 scan)
```

Exit status: 1.

## Example 2

```
$ denub sample2.txt
denub: entry 2: ok (zip64 scan)
```

Exit status: 0.

## Example 3

```
$ denub sample3.txt
denub: entry 3: warn (zip64 scan)
```

Exit status: 1.


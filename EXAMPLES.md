# wotik examples

Worked examples for wotik: each one shows a small input with a bbox audit problem and the exact report it produces.

## Example 1

```
$ wotik sample1.txt
wotik: point 1: ok (bbox audit)
```

Exit status: 0.

## Example 2

```
$ wotik sample2.txt
wotik: point 2: warn (bbox audit)
```

Exit status: 1.

## Example 3

```
$ wotik sample3.txt
wotik: point 3: warn (bbox audit)
```

Exit status: 1.


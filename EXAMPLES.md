# taced examples

Worked examples for taced: each one shows a small input with a rdate guard problem and the exact report it produces.

## Example 1

```
$ taced sample1.txt
taced: event 1: ok (rdate guard)
```

Exit status: 0.

## Example 2

```
$ taced sample2.txt
taced: event 2: ok (rdate guard)
```

Exit status: 0.

## Example 3

```
$ taced sample3.txt
taced: event 3: fix (rdate guard)
```

Exit status: 1.


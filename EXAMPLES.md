# wefaw examples

Worked examples for wefaw: each one shows a small input with a token guard problem and the exact report it produces.

## Example 1

```
$ wefaw sample1.txt
wefaw: color 1: ok (token guard)
```

Exit status: 0.

## Example 2

```
$ wefaw sample2.txt
wefaw: color 2: warn (token guard)
```

Exit status: 1.

## Example 3

```
$ wefaw sample3.txt
wefaw: color 3: warn (token guard)
```

Exit status: 1.


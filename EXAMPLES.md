# wehas examples

Worked examples for wehas: each one shows a small input with a unused stats problem and the exact report it produces.

## Example 1

```
$ wehas sample1.txt
wehas: variable 1: warn (unused stats)
```

Exit status: 1.

## Example 2

```
$ wehas sample2.txt
wehas: variable 2: ok (unused stats)
```

Exit status: 0.

## Example 3

```
$ wehas sample3.txt
wehas: variable 3: fix (unused stats)
```

Exit status: 1.


# buhup examples

Worked examples for buhup: each one shows a small input with a temp guard problem and the exact report it produces.

## Example 1

```
$ buhup sample1.txt
buhup: quantity 1: warn (temp guard)
```

Exit status: 1.

## Example 2

```
$ buhup sample2.txt
buhup: quantity 2: fix (temp guard)
```

Exit status: 1.

## Example 3

```
$ buhup sample3.txt
buhup: quantity 3: warn (temp guard)
```

Exit status: 1.


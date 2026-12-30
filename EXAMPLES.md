# ruvav examples

Worked examples for ruvav: each one shows a small input with a cmyk lint problem and the exact report it produces.

## Example 1

```
$ ruvav sample1.txt
ruvav: file 1: warn (cmyk lint)
```

Exit status: 1.

## Example 2

```
$ ruvav sample2.txt
ruvav: file 2: ok (cmyk lint)
```

Exit status: 0.

## Example 3

```
$ ruvav sample3.txt
ruvav: file 3: warn (cmyk lint)
```

Exit status: 1.


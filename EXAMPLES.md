# gubak examples

Worked examples for gubak: each one shows a small input with a reserved audit problem and the exact report it produces.

## Example 1

```
$ gubak sample1.txt
gubak: path 1: ok (reserved audit)
```

Exit status: 0.

## Example 2

```
$ gubak sample2.txt
gubak: path 2: warn (reserved audit)
```

Exit status: 1.

## Example 3

```
$ gubak sample3.txt
gubak: path 3: fix (reserved audit)
```

Exit status: 1.


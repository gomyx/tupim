# rerem examples

Worked examples for rerem: each one shows a small input with a precision lint problem and the exact report it produces.

## Example 1

```
$ rerem sample1.txt
rerem: point 1: ok (precision lint)
```

Exit status: 0.

## Example 2

```
$ rerem sample2.txt
rerem: point 2: fix (precision lint)
```

Exit status: 1.

## Example 3

```
$ rerem sample3.txt
rerem: point 3: fix (precision lint)
```

Exit status: 1.


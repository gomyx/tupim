# milox examples

Worked examples for milox: each one shows a small input with a version lint problem and the exact report it produces.

## Example 1

```
$ milox sample1.txt
milox: identifier 1: ok (version lint)
```

Exit status: 0.

## Example 2

```
$ milox sample2.txt
milox: identifier 2: warn (version lint)
```

Exit status: 1.

## Example 3

```
$ milox sample3.txt
milox: identifier 3: ok (version lint)
```

Exit status: 0.


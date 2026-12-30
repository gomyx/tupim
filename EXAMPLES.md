# refok examples

Worked examples for refok: each one shows a small input with a vendor lint problem and the exact report it produces.

## Example 1

```
$ refok sample1.txt
refok: type 1: ok (vendor lint)
```

Exit status: 0.

## Example 2

```
$ refok sample2.txt
refok: type 2: ok (vendor lint)
```

Exit status: 0.

## Example 3

```
$ refok sample3.txt
refok: type 3: fix (vendor lint)
```

Exit status: 1.


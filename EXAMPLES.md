# bedod examples

Worked examples for bedod: each one shows a small input with a hsl lint problem and the exact report it produces.

## Example 1

```
$ bedod sample1.txt
bedod: color 1: ok (hsl lint)
```

Exit status: 0.

## Example 2

```
$ bedod sample2.txt
bedod: color 2: fix (hsl lint)
```

Exit status: 1.

## Example 3

```
$ bedod sample3.txt
bedod: color 3: ok (hsl lint)
```

Exit status: 0.


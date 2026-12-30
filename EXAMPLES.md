# regun examples

Worked examples for regun: each one shows a small input with a octal guard problem and the exact report it produces.

## Example 1

```
$ regun sample1.txt
regun: string 1: ok (octal guard)
```

Exit status: 0.

## Example 2

```
$ regun sample2.txt
regun: string 2: warn (octal guard)
```

Exit status: 1.

## Example 3

```
$ regun sample3.txt
regun: string 3: ok (octal guard)
```

Exit status: 0.


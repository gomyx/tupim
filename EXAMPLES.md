# kufix examples

Worked examples for kufix: each one shows a small input with a type guard problem and the exact report it produces.

## Example 1

```
$ kufix sample1.txt
kufix: row 1: ok (type guard)
```

Exit status: 0.

## Example 2

```
$ kufix sample2.txt
kufix: row 2: fix (type guard)
```

Exit status: 1.

## Example 3

```
$ kufix sample3.txt
kufix: row 3: ok (type guard)
```

Exit status: 0.


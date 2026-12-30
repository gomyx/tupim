# saxux examples

Worked examples for saxux: each one shows a small input with a unused watch problem and the exact report it produces.

## Example 1

```
$ saxux sample1.txt
saxux: variable 1: ok (unused watch)
```

Exit status: 0.

## Example 2

```
$ saxux sample2.txt
saxux: variable 2: ok (unused watch)
```

Exit status: 0.

## Example 3

```
$ saxux sample3.txt
saxux: variable 3: warn (unused watch)
```

Exit status: 1.


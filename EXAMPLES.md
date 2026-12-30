# pijuh examples

Worked examples for pijuh: each one shows a small input with a null diff problem and the exact report it produces.

## Example 1

```
$ pijuh sample1.txt
pijuh: row 1: warn (null diff)
```

Exit status: 1.

## Example 2

```
$ pijuh sample2.txt
pijuh: row 2: ok (null diff)
```

Exit status: 0.

## Example 3

```
$ pijuh sample3.txt
pijuh: row 3: warn (null diff)
```

Exit status: 1.


# zalic examples

Worked examples for zalic: each one shows a small input with a scale audit problem and the exact report it produces.

## Example 1

```
$ zalic sample1.txt
zalic: quantity 1: ok (scale audit)
```

Exit status: 0.

## Example 2

```
$ zalic sample2.txt
zalic: quantity 2: ok (scale audit)
```

Exit status: 0.

## Example 3

```
$ zalic sample3.txt
zalic: quantity 3: warn (scale audit)
```

Exit status: 1.


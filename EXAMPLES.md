# ludev examples

Worked examples for ludev: each one shows a small input with a missing score problem and the exact report it produces.

## Example 1

```
$ ludev sample1.txt
ludev: locale 1: warn (missing score)
```

Exit status: 1.

## Example 2

```
$ ludev sample2.txt
ludev: locale 2: warn (missing score)
```

Exit status: 1.

## Example 3

```
$ ludev sample3.txt
ludev: locale 3: fix (missing score)
```

Exit status: 1.


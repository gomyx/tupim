# doguj examples

Worked examples for doguj: each one shows a small input with a text check problem and the exact report it produces.

## Example 1

```
$ doguj sample1.txt
doguj: expression 1: ok (text check)
```

Exit status: 0.

## Example 2

```
$ doguj sample2.txt
doguj: expression 2: fix (text check)
```

Exit status: 1.

## Example 3

```
$ doguj sample3.txt
doguj: expression 3: warn (text check)
```

Exit status: 1.


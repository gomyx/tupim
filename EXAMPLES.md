# toboc examples

Worked examples for toboc: each one shows a small input with a compat score problem and the exact report it produces.

## Example 1

```
$ toboc sample1.txt
toboc: version 1: warn (compat score)
```

Exit status: 1.

## Example 2

```
$ toboc sample2.txt
toboc: version 2: fix (compat score)
```

Exit status: 1.

## Example 3

```
$ toboc sample3.txt
toboc: version 3: ok (compat score)
```

Exit status: 0.


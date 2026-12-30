# zuwed examples

Worked examples for zuwed: each one shows a small input with a err count problem and the exact report it produces.

## Example 1

```
$ zuwed sample1.txt
zuwed: line 1: warn (err count)
```

Exit status: 1.

## Example 2

```
$ zuwed sample2.txt
zuwed: line 2: ok (err count)
```

Exit status: 0.

## Example 3

```
$ zuwed sample3.txt
zuwed: line 3: warn (err count)
```

Exit status: 1.


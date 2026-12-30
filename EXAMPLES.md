# wutux examples

Worked examples for wutux: each one shows a small input with a sha1 scan problem and the exact report it produces.

## Example 1

```
$ wutux sample1.txt
wutux: digest 1: warn (sha1 scan)
```

Exit status: 1.

## Example 2

```
$ wutux sample2.txt
wutux: digest 2: ok (sha1 scan)
```

Exit status: 0.

## Example 3

```
$ wutux sample3.txt
wutux: digest 3: fix (sha1 scan)
```

Exit status: 1.


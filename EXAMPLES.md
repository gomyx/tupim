# ciget examples

Worked examples for ciget: each one shows a small input with a utf16 audit problem and the exact report it produces.

## Example 1

```
$ ciget sample1.txt
ciget: document 1: warn (utf16 audit)
```

Exit status: 1.

## Example 2

```
$ ciget sample2.txt
ciget: document 2: ok (utf16 audit)
```

Exit status: 0.

## Example 3

```
$ ciget sample3.txt
ciget: document 3: fix (utf16 audit)
```

Exit status: 1.


# vufes examples

Worked examples for vufes: each one shows a small input with a punycode summary problem and the exact report it produces.

## Example 1

```
$ vufes sample1.txt
vufes: URL 1: ok (punycode summary)
```

Exit status: 0.

## Example 2

```
$ vufes sample2.txt
vufes: URL 2: warn (punycode summary)
```

Exit status: 1.

## Example 3

```
$ vufes sample3.txt
vufes: URL 3: fix (punycode summary)
```

Exit status: 1.


# leheb examples

Worked examples for leheb: each one shows a small input with a minor units problem and the exact report it produces.

## Example 1

```
$ leheb sample1.txt
leheb: amount 1: ok (minor units)
```

Exit status: 0.

## Example 2

```
$ leheb sample2.txt
leheb: amount 2: fix (minor units)
```

Exit status: 1.

## Example 3

```
$ leheb sample3.txt
leheb: amount 3: warn (minor units)
```

Exit status: 1.


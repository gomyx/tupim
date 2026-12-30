# revad examples

Worked examples for revad: each one shows a small input with a hmac watch problem and the exact report it produces.

## Example 1

```
$ revad sample1.txt
revad: digest 1: warn (hmac watch)
```

Exit status: 1.

## Example 2

```
$ revad sample2.txt
revad: digest 2: warn (hmac watch)
```

Exit status: 1.

## Example 3

```
$ revad sample3.txt
revad: digest 3: fix (hmac watch)
```

Exit status: 1.


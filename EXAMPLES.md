# biquq examples

Worked examples for biquq: each one shows a small input with a tzdb trace problem and the exact report it produces.

## Example 1

```
$ biquq sample1.txt
biquq: timestamp 1: warn (tzdb trace)
```

Exit status: 1.

## Example 2

```
$ biquq sample2.txt
biquq: timestamp 2: ok (tzdb trace)
```

Exit status: 0.

## Example 3

```
$ biquq sample3.txt
biquq: timestamp 3: fix (tzdb trace)
```

Exit status: 1.


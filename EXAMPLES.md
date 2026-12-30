# qazud examples

Worked examples for qazud: each one shows a small input with a duration diff problem and the exact report it produces.

## Example 1

```
$ qazud sample1.txt
qazud: timestamp 1: ok (duration diff)
```

Exit status: 0.

## Example 2

```
$ qazud sample2.txt
qazud: timestamp 2: fix (duration diff)
```

Exit status: 1.

## Example 3

```
$ qazud sample3.txt
qazud: timestamp 3: ok (duration diff)
```

Exit status: 0.


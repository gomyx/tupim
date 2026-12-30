# befiq examples

Worked examples for befiq: each one shows a small input with a retry count problem and the exact report it produces.

## Example 1

```
$ befiq sample1.txt
befiq: request 1: fix (retry count)
```

Exit status: 1.

## Example 2

```
$ befiq sample2.txt
befiq: request 2: ok (retry count)
```

Exit status: 0.

## Example 3

```
$ befiq sample3.txt
befiq: request 3: fix (retry count)
```

Exit status: 1.


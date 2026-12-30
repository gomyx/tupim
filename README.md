# hivol

hivol is a TypeScript utility that inspects YAML documents for octal summary issues and returns a precise exit code.

hivol - octal summary for YAML documents, in TypeScript


## Getting it

```sh
npm install github:gomyx/tupim
```

Single file, standard library only. Works on Node 20 or newer.

## Sample output

```
hivol [note] document #1: merge keys (<<) are a 1.1 extension that some 1.2 parsers dr
hivol [repair] document #2: YAML 1.1 and 1.2 disagree on octal literals and boolean spel
hivol [pass] document #3: tabs are not allowed for indentation, only spaces
hivol [note] document #4: the Norway problem: unquoted NO, off and y become booleans u
hivol [pass] document #5: anchors and aliases can expand exponentially (the billion la
```

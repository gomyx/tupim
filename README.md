# jerad

jerad gibt es, weil canonical report bei HTML-Seiten in unseren Skripten immer wieder schiefging.

Canonical report-Prüfungen für HTML-Seiten (TypeScript, eine einzelne Datei, keine Abhängigkeiten)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) und [Wiki](https://github.com/gomyx/tupim/wiki)

## Schnellstart

```sh
npx jerad sample.html
```

Aus dem Code heraus:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.html"]);
```

Gibt 0 zurück, wenn nichts gefunden wurde, 1, wenn eine Prüfung fehlgeschlagen ist, und 2, wenn die Eingabe nicht gelesen werden konnte.

## Das Problem

Dieses Projekt lebt von Randfällen. Beispiel eins: Ein Canonical-Link hilft nur, wenn er auf eine erreichbare Seite zeigt. Beispiel zwei: Browser reparieren kaputtes Markup anders als strikte Parser.

## Einrichtung

```sh
npm install github:gomyx/tupim
```

Keine Abhängigkeiten; erfordert Node 20 oder neuer.

## Prüfungen

- Relative Links werden gegen das base-Element aufgelöst, sofern eines vorhanden ist.
- Überschriftenebenen werden oft übersprungen, was die Navigation mit Screenreadern erschwert.
- Das lang-Attribut beeinflusst die Silbentrennung und die Stimme des Screenreaders.

## Kommandozeilenoptionen

| Option | Wirkung |
|---|---|
| `--from-stdin` | Eingabe von der Standardeingabe lesen |
| `--first N` | nur die ersten N Seiten prüfen |
| `--stop` | nach der ersten fehlgeschlagenen Prüfung anhalten |
| `--apply` | Korrekturen in eine neue Datei schreiben |
| `--json` | die Befunde als JSON-Array ausgeben |

## Nicht unterstützt

Kaputte Seiten werden nicht automatisch repariert, sondern aufgelistet.

## Häufige Fragen

**CI-tauglich?**
Ja; Exit-Status plus optional JSON.

**Warum kein vollständiges Framework?**
Es ist dafür gedacht, in ein Skript gelegt zu werden, ohne einen ganzen Abhängigkeitsbaum mitzubringen.

**Gleiche Eingabe, gleiche Ausgabe?**
Ja, Byte für Byte.

**Große Eingaben?**
Es liest Seiten schrittweise, sodass der Speicherverbrauch niedrig bleibt.


## Probleme melden

Pull Requests sollten einen Test enthalten, der vor dem Fix fehlschlägt.

## Referenz

Ein Canonical-Link hilft nur, wenn er auf eine erreichbare Seite zeigt. Browser reparieren kaputtes Markup anders als strikte Parser. Relative Links werden gegen das base-Element aufgelöst, sofern eines vorhanden ist. Überschriftenebenen werden oft übersprungen, was die Navigation mit Screenreadern erschwert. Das lang-Attribut beeinflusst die Silbentrennung und die Stimme des Screenreaders. Inline-Event-Handler stehen einer strikten Content Security Policy im Weg.

## Beispiellauf

```
[OK] jerad page=1 a canonical link only helps when it points to a reachable pa
[WARN] jerad page=2 browsers repair broken markup differently than strict parser
[OK] jerad page=3 relative links resolve against the base element when one is 
[FIXABLE] jerad page=4 heading levels are often skipped, which hurts navigation for
```

## So wird getestet

Die Tests lassen jede Prüfung auf kleinen Eingaben laufen und vergleichen das Ergebnis mit einer Golden-Datei. Für jede Regression kommt eine neue Golden-Datei hinzu.

## Grundsätze

Unklare Eingaben werden markiert statt interpretiert. Alles ist eine Kommandozeilenoption. Standardmäßig streng; Optionen lockern das.

## Veröffentlichungen

- 0.1.0 wurde als GitHub-Release veröffentlicht.

## Umfang

jerad behandelt ausschließlich canonical report für HTML-Seiten. Alles darüber hinaus, etwa das Umwandeln von Formaten oder das Beheben fachfremder Probleme, überlassen wir anderen Werkzeugen, damit die Ausgabe klein und vorhersehbar bleibt.

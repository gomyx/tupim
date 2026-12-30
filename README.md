# nujez

nujez prüft Medientypen auf magic map und meldet Probleme in einem stabilen, sortierbaren Format.

Magic map-Prüfungen für Medientypen (TypeScript, eine einzelne Datei, keine Abhängigkeiten)


## Links

- [Releases](https://github.com/gomyx/tupim/releases) und [Wiki](https://github.com/gomyx/tupim/wiki)

## Einrichtung

```sh
npm install github:gomyx/tupim
```

Keine Abhängigkeiten; erfordert Node 20 oder neuer.

## Schnellstart

```sh
npx nujez sample.mime
```

Aus dem Code heraus:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Gibt 0 zurück, wenn nichts gefunden wurde, 1, wenn eine Prüfung fehlgeschlagen ist, und 2, wenn die Eingabe nicht gelesen werden konnte.

## Kommandozeilenoptionen

| Option | Wirkung |
|---|---|
| `--stop` | nach der ersten fehlgeschlagenen Prüfung anhalten |
| `--json` | die Befunde als JSON-Array ausgeben |
| `--first N` | nur die ersten N Typen prüfen |
| `--apply` | Korrekturen in eine neue Datei schreiben |
| `--no-output` | nur der Exit-Status zählt |

## Das Problem

Dieses Projekt lebt von Randfällen. Beispiel eins: Parameter wie charset gehören zum Medientyp und verändern seine Bedeutung. Beispiel zwei: Multipart-Grenzen dürfen in keinem Teilkörper vorkommen.

## Prüfungen

- Dateiendungen werden je nach Betriebssystem unterschiedlich auf Typen abgebildet.
- Typ und Subtyp unterscheiden nicht zwischen Groß- und Kleinschreibung, Parameterwerte unter Umständen schon.
- Application/octet-stream ist die sichere Voreinstellung für unbekannte Binärdaten.

## Häufige Fragen

**Warum kein vollständiges Framework?**
Es ist dafür gedacht, in ein Skript gelegt zu werden, ohne einen ganzen Abhängigkeitsbaum mitzubringen.

**Große Eingaben?**
Es liest Typen schrittweise, sodass der Speicherverbrauch niedrig bleibt.

**Fasst es die originalen Medientypen an?**
Nie. Korrekturen landen, falls gewünscht, in einer neuen Datei.

**CI-tauglich?**
Ja; Exit-Status plus optional JSON.


## Probleme melden

Bitte fügen Sie die genaue Eingabe ein; die meisten Fehler sind Randfälle.

## Referenz

Parameter wie charset gehören zum Medientyp und verändern seine Bedeutung. Multipart-Grenzen dürfen in keinem Teilkörper vorkommen. Dateiendungen werden je nach Betriebssystem unterschiedlich auf Typen abgebildet. Typ und Subtyp unterscheiden nicht zwischen Groß- und Kleinschreibung, Parameterwerte unter Umständen schon. Application/octet-stream ist die sichere Voreinstellung für unbekannte Binärdaten. Browser schnüffeln im Inhalt und ignorieren einen deklarierten Typ unter Umständen, solange nosniff nicht gesetzt ist.

## Beispiellauf

```
[FIXABLE] nujez type=1 parameters like charset are part of the media type and chang
[WARN] nujez type=2 multipart boundaries must not appear inside any part body
[WARN] nujez type=3 file extensions map to types differently across operating sy
[FIXABLE] nujez type=4 type and subtype are case-insensitive, parameter values may 
```

## So wird getestet

Die Tests lassen jede Prüfung auf kleinen Eingaben laufen und vergleichen das Ergebnis mit einer Golden-Datei. Für jede Regression kommt eine neue Golden-Datei hinzu.

## Grundsätze

Alles ist eine Kommandozeilenoption. Unklare Eingaben werden markiert statt interpretiert. Ergebnisse gehen nach stdout, Fehler nach stderr.

## Veröffentlichungen

- 0.1.0 wurde als GitHub-Release veröffentlicht.

## Umfang

nujez behandelt ausschließlich magic map für Medientypen. Alles darüber hinaus, etwa das Umwandeln von Formaten oder das Beheben fachfremder Probleme, überlassen wir anderen Werkzeugen, damit die Ausgabe klein und vorhersehbar bleibt.

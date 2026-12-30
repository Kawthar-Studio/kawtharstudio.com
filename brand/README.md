# Kawthar Studio – Logo

Eine Kuppel aus elf senkrechten Linien, darüber ein Tropfen als Spitze. Entschieden am 30.12.2026 (Runde 4, Entwurf A „Feinschliff“, dazu F „Gestapelt“). Entwürfe und Varianten: Claude-Canvas „Kawthar Studio – Logo-Entwürfe“.

Bedeutung, nach innen: Die elf Linien stehen für die elf Imame aus der Nachkommenschaft Fatimas (al-Kawthar in der schiitischen Tafsir), die Kuppel für das Zuhause, der Tropfen für die Quelle (Kawthar = Fülle). Nach außen liest sich das Zeichen als Kuppel und zugleich als Audio-Pegel, also Medien. Die Bedeutung muss nirgends erklärt werden.

## Farben

| Name    | Wert      | Verwendung                                    |
| ------- | --------- | --------------------------------------------- |
| Petrol  | `#0f6b74` | Zeichen auf hellem Grund, Grund für Profilbild und Icons |
| Tinte   | `#14232b` | Schriftzug „Kawthar“, dunkler Grund           |
| Schiefer| `#5b6b73` | Schriftzug „Studio“ auf hellem Grund          |
| Minze   | `#7fd0c8` | Zeichen auf dunklem Grund                     |
| Creme   | `#fbfaf7` | heller Seitengrund (wie die Website)          |

## Dateien

| Datei | Wofür |
| ----- | ----- |
| `kawthar-logo.svg` / `png/kawthar-logo.png` | Hauptlogo quer: Zeichen in Petrol, Schriftzug in Tinte/Schiefer, transparent |
| `kawthar-logo-dark.svg` / `png/kawthar-logo-dark.png` | Quer für dunklen Grund: Zeichen in Minze, Schriftzug weiß |
| `kawthar-logo-stacked.svg` | Gestapelt (Zeichen über „KAWTHAR STUDIO“), für Visitenkarten, Abspann, quadratische Flächen |
| `kawthar-logo-stacked-white.svg` | Gestapelt in Weiß für Petrol oder dunklen Grund |
| `kawthar-mark.svg`, `kawthar-mark-white.svg`, `png/kawthar-mark*-512.png` | Nur das Zeichen, transparent |
| `kawthar-mark-mono.svg` | Einfarbig, übernimmt `currentColor` (Druck, Stempel) |
| `kawthar-profile.svg` / `png/kawthar-profile-640.png` | Quadratisches Profilbild (Instagram, WhatsApp, YouTube, GitHub: Plattform schneidet rund zu) |
| `kawthar-avatar.svg` / `png/kawthar-avatar-512.png` | Rundes Profilbild mit transparenten Ecken |
| `kawthar-app-icon.svg` / `png/kawthar-app-icon-1024.png` | Vollflächiges Icon (z. B. Google-/Meta-Business-Konto) |
| `png/apple-touch-icon-180.png` | iOS-Homescreen der Website |
| `kawthar-favicon.svg` / `png/favicon-32.png` | Vereinfacht für 16–48 px: sieben dickere Linien statt elf, abgerundetes Quadrat in Petrol. Liegt als `/favicon.svg` und im Kopf der Website |
| `kawthar-cover.svg` / `png/kawthar-cover-1640x624.png` | Titelbild (Facebook, LinkedIn u. a.): Zeichen, Schriftzug, „Apps, Websites und digitale Medien“, URL auf Tinte; Inhalt mittig in ca. 1110 px, weil Facebook mobil seitlich beschneidet |

Der Schriftzug liegt in allen SVGs als Pfad vor (Outfit SemiBold 600 / Regular 400), die Dateien brauchen also keine Schrift.

## Regeln

- Unter 48 px immer die vereinfachte Favicon-Form nehmen.
- Auf hellem Grund Zeichen in Petrol, auf dunklem in Minze oder Weiß.
- Zeichen nicht verzerren, drehen, umfärben (außer einfarbig) oder die Zahl der Linien ändern (außer Favicon).
- Schriftzug: „Kawthar“ in Outfit 600, „Studio“ in Outfit 400, Laufweite −2 %. Gestapelt in Versalien mit weiter Laufweite.
- Im Impressum und in Verträgen immer „Kawthar Studio – Inh. <bürgerlicher Name>“; das Logo ersetzt diesen Zusatz nicht.

## Neu erzeugen

`tools/make.js` erzeugt alle SVGs, `tools/render.sh` rendert die PNGs mit Headless Chrome:

```sh
cd brand/tools
npm install
npm run svg
npm run png
```

Die Schriftdateien in `tools/` sind Outfit (SIL Open Font License).

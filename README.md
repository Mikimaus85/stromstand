# Stromstand

**Strom, Solar und Wasser im Blick: Zählerstände erfassen, Kosten und Erträge sehen, Jahre vergleichen. Offline und ohne Konto.**

Version 1.8.1 · Deutsch · iPhone, iPad, Android, Rechner · [English](README.en.md)

[**App öffnen**](https://mikimaus85.github.io/stromstand/) · [Werbeseite](https://mikimaus85.github.io/stromstand/werbung.html) · [Hilfe](https://mikimaus85.github.io/stromstand/hilfe.html) · [Datenschutz](https://mikimaus85.github.io/stromstand/datenschutz.html) · [Impressum](https://mikimaus85.github.io/stromstand/impressum.html)

| Übersicht | Zähler fotografieren | Solar |
|---|---|---|
| ![Übersicht](bild-uebersicht.jpg) | ![Zählerfoto](bild-foto.jpg) | ![Solar](bild-solar.jpg) |

## Was die App kann

| Bereich | Funktionen |
|---|---|
| **Zähler** | Netzbezug, PV-Erzeugung, Einspeisung und Wasser; Zählerwechsel mit altem Endstand und neuem Anfangsstand |
| **Ablesen** | von Hand oder mit der Kamera, die Texterkennung läuft auf dem Gerät |
| **Geld** | Zahlungen und Abschläge, Kosten und Einspeisevergütung |
| **Auswertung** | Grafiken je Monat und Jahr, Jahresvergleich, PDF- und CSV-Export |
| **Erinnerung** | Termine für die Ablesung (Kalenderdatei bzw. Mitteilung in der Store-App) |
| **Eingabe** | Prüfung auf Tippfehler vor dem Speichern, fehlende Monate schätzen, Zählerstand per E-Mail melden |
| **Schutz** | frühere Stände zurückholen, App-Sperre, Verschlüsselung AES-256 auf Wunsch, Daten und Fotos bleiben auf dem Gerät |
| **Freiwillig** | Abgleich über das eigene Google Drive (verschlüsselt), KI mit eigenem Anthropic-Schlüssel (nur Web-Version) |

Darstellung: Auto, Hell oder Dunkel. Was sich geändert hat, steht in [CHANGELOG.md](CHANGELOG.md). Dieses Repository enthält keine persönlichen Daten, alle Bilder zeigen Musterdaten.

## Installieren

- **iPhone und iPad:** Link in Safari öffnen → Teilen → **Zum Home-Bildschirm**.
- **Android:** Link in Chrome öffnen → Menü → **App installieren**.

Nach dem ersten Öffnen funktioniert die App auch ohne Internet.

## Update hochladen

1. ZIP in der Dateien-App antippen. Es entsteht ein Ordner mit allen Dateien.
2. Auf github.com das Repository öffnen: **Add file → Upload files**.
3. Alle Dateien aus dem Ordner auswählen und **Commit changes** tippen. Die alten Dateien werden ersetzt.
4. Nach ein bis zwei Minuten die App öffnen. Sie lädt die neue Fassung selbst. Die Daten bleiben erhalten.

Wer eigene Änderungen an `index.html` macht, muss in `sw.js` die Zeile `VERSION` hochzählen. Sonst behalten die Geräte die alte Fassung.

## Dateien in diesem Repository

| Datei | Zweck |
|---|---|
| `index.html`, `sw.js`, `manifest.webmanifest` | die App und der Offline-Betrieb |
| `anbieter.js` | Anbieter-Angaben für Impressum und Datenschutz |
| `impressum.html`, `datenschutz.html`, `datenschutz-app.html`, `nutzungsbedingungen.html`, `hilfe.html`, `werbung.html` | öffentliche Seiten |
| `tesseract*.js`, `worker.min.js`, `eng.traineddata.gz`, `LICENSE-tesseract.txt` | Texterkennung mit Lizenz, lokal eingebunden |
| `erinnerung.ics`, `erinnerung-wasser.ics` | Kalender-Erinnerungen |
| `build-app.yml`, `package.json`, `capacitor.config.json`, `PrivacyInfo.xcprivacy`, `ic_stat_stromstand.xml` | Bau der Android- und iOS-App |
| `icon-*.png`, `bild-*.jpg` | Symbole und Bilder für diese Seite |
| `CHANGELOG.md`, `LICENSE.md`, `SECURITY.md`, `GITHUB-ANGABEN.md` | Änderungen, Lizenz, Sicherheit, Angaben für GitHub |

## Abgleich über Google Drive einrichten

In der Google-Cloud-Konsole als Weiterleitungs-URI genau `https://mikimaus85.github.io/stromstand/` eintragen. Die App nutzt nur ihren eigenen App-Ordner und speichert dort verschlüsselt.

## App-Store-Version (iOS und Android)

Dieselbe App wird mit Capacitor verpackt und bekommt Mitteilungen, Kamera, Face ID bzw. Fingerabdruck und Teilen über das System.

1. `build-app.yml` nach `.github/workflows/build-app.yml` verschieben (Datei öffnen → Stift → im Namensfeld `.github/workflows/` davor schreiben → Commit).
2. **Actions → App bauen → Run workflow**.
3. Ohne Schlüssel entsteht ein Prüfbau und eine Android-Test-APK.
4. Für die Stores diese Secrets anlegen (Settings → Secrets and variables → Actions):

| Secret | Zweck |
|---|---|
| `APPLE_TEAM_ID`, `APPSTORE_KEY_ID`, `APPSTORE_ISSUER_ID`, `APPSTORE_API_KEY_P8_BASE64` | TestFlight und App Store |
| `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` | Google Play |

## Grenzen

Die Werte dienen der eigenen Übersicht. Maßgeblich sind die Abrechnungen der Versorger.

## Kontakt und Lizenz

Miroslav Bojanic · bojanicm041285@gmail.com · Sicherheitslücken siehe [SECURITY.md](SECURITY.md).
© 2026 Miroslav Bojanic, alle Rechte vorbehalten, siehe [LICENSE.md](LICENSE.md).

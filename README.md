# Stromstand

Offline-Web-App (PWA) und App-Store-Version zum Erfassen von Strom-, PV-, Einspeise- und Wasserzählern – mit Zahlungen/Abschlägen, Grafiken, Jahresvergleich, Zählerwechseln, Kamera-Ablesung, App-Sperre, PDF- und CSV-Export.

- Läuft komplett auf dem Gerät, Daten und Fotos bleiben lokal (IndexedDB), optional verschlüsselt (AES-256).
- Dieses Repository enthält **keine persönlichen Daten**.
- Optional: Abgleich zwischen iPhone und iPad über Google Drive (verschlüsselt, nur App-Ordner, Weiterleitungs-URI https://mikimaus85.github.io/stromstand/ eintragen).
- Optional: KI-Unterstützung mit eigenem Anthropic-Schlüssel (nur Web-Version).
- Texterkennung liegt im Repository (`tesseract*.js`, `worker.min.js`, `eng.traineddata.gz`), kein fremder Server.
- Web-App: Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“.

## App-Store-Version (iOS und Android)

Dieselbe App wird mit Capacitor verpackt und bekommt native Funktionen: Mitteilungen zur Ablesung, Kamera, Face ID / Fingerabdruck, Teilen über das System und eine fest eingebaute Texterkennung (keine Internetverbindung).

1. Die Datei `build-app.yml` nach `.github/workflows/build-app.yml` verschieben (Datei öffnen → Stift → im Namensfeld `.github/workflows/` davor tippen → Commit).
2. Actions → „App bauen“ → Run workflow.
3. Ohne Schlüssel entsteht ein Prüfbau (zeigt, dass die App fehlerfrei baut) und eine Android-Test-APK.
4. Für TestFlight/App Store diese Secrets anlegen (Settings → Secrets and variables → Actions):
   `APPLE_TEAM_ID`, `APPSTORE_KEY_ID`, `APPSTORE_ISSUER_ID`, `APPSTORE_API_KEY_P8_BASE64`.
   Für Google Play: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.

Projektdateien: `package.json`, `capacitor.config.json`, `PrivacyInfo.xcprivacy`, `ic_stat_stromstand.xml`, `icon-1024.png`, `icon-foreground.png`.

Version 1.7.0

Werbeseite mit QR-Code: https://mikimaus85.github.io/stromstand/werbung.html

# Hammer & Schraube — Platzhalter-Website

Designstudio aus München.

Statische Ein-Seiten-Website (reines HTML/CSS, kein Build-Schritt). Stilistisch angelehnt
an markoneill.studio (weiß, schwarz, Raster, abgerundete Kacheln, Versal-Captions in Mono)
und an den Hammer-&-Schraube-Briefbogen (Logo, Mono-Typo, gesperrte Labels, Tabellenlinien).

## Struktur

```
public/                    Alles, was veröffentlicht wird
  index.html               Startseite: Intro · Leistungen · Kontakt
  impressum.html           Impressum & Datenschutz (PLATZHALTER – vor Livegang ergänzen!)
  404.html                 Fehlerseite
  assets/logo.svg          Logo als Vektor (aus dem Briefbogen-PDF extrahiert)
  assets/favicon.svg       Favicon (Sechskant)
  assets/style.css         Gestaltung
  assets/main.js           Live-Uhrzeit München
  assets/fonts/            Geist & Geist Mono (SIL OFL, lokal gehostet – DSGVO-freundlich)
.github/workflows/pages.yml   Automatische Veröffentlichung bei jedem Push auf main
```

## Lokal ansehen

```
python3 -m http.server -d public   # → http://localhost:8000
```

## Hosting (GitHub Pages)

Jeder Push auf `main` veröffentlicht den Ordner `public/` per GitHub Action
(`.github/workflows/pages.yml`) auf GitHub Pages.

Eigene Domain (hammerundschraube.de): Repo → Settings → Pages → *Custom domain* eintragen
und beim Domain-Anbieter die DNS-Einträge setzen (A-Records auf
185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` als CNAME auf
`hmmrmnn.github.io`). Danach „Enforce HTTPS“ aktivieren.

## Offene Punkte

- **Schrift:** Der Briefbogen nutzt *Akkurat Mono* (Lineto, lizenzpflichtig). Hier ersetzt durch
  *Geist Mono* / *Geist*. Mit Webfont-Lizenz einfach die `@font-face`-Regeln in `assets/style.css` tauschen.
- **Texte:** Leistungen und Kurzbeschreibungen sind Vorschläge – bitte prüfen.
- **Impressum/Datenschutz:** Rechtsform, Telefon, Verantwortliche, Hosting-Anbieter ergänzen.

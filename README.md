<div align="center">
  <img src="images/logo.png" alt="LullabyApps Logo" width="120" />
  <h1>LullabyApps</h1>
  <h3>Static web hub for the growing Lullaby offline Android application suite</h3>
  <p><strong>Centralizes fast, native, offline-first Android utilities with zero ads and zero telemetry.</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-1d5746" alt="Tech Stack" />
    <img src="https://img.shields.io/badge/Platform-Static%20Web-333333" alt="Platform" />
    <img src="https://img.shields.io/badge/Architecture-Zero%20Build-52524c" alt="Architecture" />
    <img src="https://img.shields.io/badge/Privacy-100%25%20Offline-161614" alt="Privacy" />
  </p>
</div>

---

## Introduction

LullabyApps is a lightweight static web portal designed to present and centralize a growing suite of native Android utilities maintained under the Lullaby brand: Appareil Photo, Galerie, Notes, Musique (all v5.3.13), and upcoming tools such as Fichiers, Horloge, and Enregistreur. It addresses the need for a fast, self-contained catalog free from external trackers, frameworks, and runtime overhead. The site is intended for Android users seeking offline-first daily tools without advertisements or telemetry.

## Overview

The portal is built as a single-page application in pure HTML5, CSS3, and Vanilla ES2020 JavaScript, accompanied by standalone legal and privacy pages. Users can browse available and upcoming applications, download available APKs, open an accessible technical specification dialog for each app, toggle light and dark themes with dedicated PNG icons, and switch between French and English with local persistence.

## Features

### Application Catalog
- Presents available v5.3.13 apps (Appareil Photo, Galerie, Notes, Musique) alongside upcoming additions (Fichiers, Horloge, Enregistreur).
- Provides a dedicated green download button for each application.
- Displays detailed technical sheets inside a native HTML dialog element populated safely via textContent.

### Interface and Accessibility
- Provides light and dark themes toggled via clair.png and sombre.png icons with automatic system preference detection.
- Includes a bilingual French and English language selector persisted locally.
- Implements keyboard navigation, skip links, semantic landmarks, and WCAG AA contrast ratios.
- Adapts fluidly across mobile, tablet, and desktop viewports without fixed outer max-width constraints.

### Security and SEO
- Enforces a strict Content Security Policy and referrer policy in every HTML document.
- Includes Open Graph tags, Twitter Card metadata, Schema.org JSON-LD, robots.txt, sitemap.xml, and site.webmanifest.
- Operates with zero third-party scripts, zero cookies, and zero external network requests.

## User Interface

The layout favors a sober editorial hierarchy built on neutral stone tones and a single deep pine accent color. Typography relies exclusively on native system fonts for immediate rendering and zero layout shift. Transitions are restricted to transform and opacity within 150 ms and are fully disabled when prefers-reduced-motion is active.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure, native dialog modal, and structured metadata |
| CSS3 | Fluid responsive layout, custom properties, and light/dark theming |
| JavaScript (ES2020) | Bilingual i18n, modal population, mobile menu, and theme persistence |
| PNG | Favicon, brand emblem, theme icons, and application icons |

## Project Structure

- LullabyApps/
  - images/
    - icon.png
    - logo.png
    - clair.png
    - sombre.png
    - camera.png
    - galerie.png
    - notes.png
    - musique.png
    - files.png
    - horloge.png
    - microphone.png
  - index.html
  - lullabyapps.css
  - lullabyapps.js
  - mentions-legales.html
  - politique-confidentialite.html
  - robots.txt
  - sitemap.xml
  - site.webmanifest
  - README.md
  - .gitignore

| File | Responsibility |
| --- | --- |
| index.html | Main catalog page, technical comparison table, and native app detail dialog |
| lullabyapps.css | Complete stylesheet covering layout, themes, responsive rules, and accessibility |
| lullabyapps.js | Deferred Vanilla JS managing FR/EN language switch, dialog state, mobile menu, and theme toggle |
| mentions-legales.html | Standalone legal notice page |
| politique-confidentialite.html | Standalone privacy policy page |
| robots.txt | Crawler directives and sitemap reference |
| sitemap.xml | XML index of public pages |
| site.webmanifest | Web application manifest metadata |

## Getting Started

### Prerequisites
- Any modern web browser (Firefox, Chromium, Brave, Safari)
- Python 3 (optional, for local HTTP serving)

### Clone the Repository

    git clone https://github.com/Johanes-mg/LullabyApps.git
    cd LullabyApps

### Build

No build step is required. All assets are served directly as static files.

### Run / Install

    python -m http.server 8000

Open http://localhost:8000 in your browser, or open index.html directly.

## Design and Performance Architecture

- Static HTML delivery for all above-the-fold content to ensure minimal First Contentful Paint and Largest Contentful Paint.
- Combined uncompressed payload of HTML, CSS, and JavaScript well below 80 KB.
- Explicit integer width and height attributes on every image element to prevent Cumulative Layout Shift.
- Deferred script loading with cached DOM references and event delegation to minimize garbage collection.
- Off-screen sections optimized with content-visibility: auto and contain-intrinsic-size.
- Complete offline capability with zero external fonts, CDN scripts, or telemetry calls.

## Data Storage and Privacy

The site stores only two optional keys (lullabyapps_theme and lullabyapps_lang) in browser localStorage to remember visual theme and language preferences. Reading and writing are wrapped in try/catch blocks. No cookies, analytics, or personal data are collected or transmitted.

## Permissions and Runtime Dependencies

This web portal requires no browser permissions and no runtime dependencies. The showcased Android applications request only local device permissions required for their core tasks and operate offline without network permissions.

## Roadmap

- [ ] Publish Fichiers, Horloge, and Enregistreur to the catalog as releases become available
- [ ] Add direct signed APK download links and SHA-256 checksum verification blocks

## Contributing

For issue reports or documentation suggestions:

1. Fork the repository if public mirror access is enabled.
2. Create a dedicated branch for your proposed change.
3. Apply your edits while preserving zero-comment, zero-emoji, and zero-dependency standards.
4. Verify rendering locally with python -m http.server 8000.
5. Submit a pull request describing the exact files modified.

## Author

**Johanes-mg**

## License

All rights reserved to Lullaby.

<div align="center">
  <p><strong>LullabyApps: Native Android essentials without ads or telemetry.</strong></p>
  <p><em>Pure HTML5, CSS3, and Vanilla JavaScript engineered for zero-overhead static delivery.</em></p>
</div>

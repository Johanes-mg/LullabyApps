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

## Author

**Johanes-mg**

## License

All rights reserved to Lullaby.

<div align="center">
  <p><strong>LullabyApps: Native Android essentials without ads or telemetry.</strong></p>
  <p><em>Pure HTML5, CSS3, and Vanilla JavaScript engineered for zero-overhead static delivery.</em></p>
</div>

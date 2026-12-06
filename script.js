"use strict";

const APPS = [
  {
    name: "Camera",
    pkg: "com.cameralullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Camera_com.cameralullaby.mg.apk",
    desc: {
      fr: "Appareil photo inspiré de MIUI avec grille, tilt-shift, 9 filtres temps réel, HDR, minuteur, formats (1:1, 3:4, 9:16, Full), mode Pro et scanner QR.",
      en: "MIUI-inspired camera with grid, tilt-shift, 9 real-time filters, HDR, timer, aspect ratios (1:1, 3:4, 9:16, Full), Pro mode, and QR scanner."
    },
    tags: ["CameraX", "ZXing QR", "Jetpack Compose"]
  },
  {
    name: "Galerie",
    pkg: "com.galerielullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Galerie_com.galerielullaby.mg.apk",
    desc: {
      fr: "Galerie photo et vidéo rapide avec regroupement par jour, zoom par pincement sur la grille, albums intelligents, éditeur photo non destructif et corbeille Room.",
      en: "Fast photo and video gallery with day grouping, pinch-to-zoom grid density, smart albums, non-destructive photo editor, and Room-backed trash."
    },
    tags: ["MediaStore", "Room DB", "Coil"]
  },
  {
    name: "Musique",
    pkg: "com.musiclullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Musique_com.musiclullaby.mg.apk",
    desc: {
      fr: "Lecteur audio hors ligne avec contrôle temps réel de la vitesse (50 %-200 %) et du pitch, forme d'onde interactive, boucle A-B, éditeur de tags et découpage audio.",
      en: "Offline audio player with real-time speed (50%-200%) and pitch control, interactive waveform scrubbing, A-B loop, tag editor, and audio trimming."
    },
    tags: ["Media3 ExoPlayer", "FFT Waveform", "Sonic DSP"]
  },
  {
    name: "Notes",
    pkg: "com.noteslullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Notes_com.noteslullaby.mg.apk",
    desc: {
      fr: "Prise de notes et listes de tâches (To-Do) avec carnets, étiquettes, épinglage, archivage, 5 thèmes (dont AMOLED) et sauvegarde/restauration ZIP & JSON.",
      en: "Distraction-free notes and to-do lists with notebooks, tags, pinning, archiving, 5 themes (including AMOLED), and ZIP & JSON backup/restore."
    },
    tags: ["Masonry Grid", "ZIP / JSON Backup", "Offline"]
  },
  {
    name: "Horloge",
    pkg: "com.horlogelullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Horloge_com.horlogelullaby.mg.apk",
    desc: {
      fr: "Alarme avec molette infinie, horloge mondiale, chronomètre avec tours et minuteur avec préréglages et notifications d'état.",
      en: "Alarm with infinite wheel picker, world clock, stopwatch with laps, and timer with presets and status notifications."
    },
    tags: ["Alarm", "World Clock", "Stopwatch & Timer"]
  },
  {
    name: "Recorder",
    pkg: "com.recorderlullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Recorder_com.recorderlullaby.mg.apk",
    desc: {
      fr: "Enregistreur vocal avec visualisation d'amplitude en direct, encodage configurable (m4a, 3gp, ogg, jusqu'à 320 kbps), lecteur intégré et corbeille.",
      en: "Voice recorder with live amplitude waveform, configurable encoding (m4a, 3gp, ogg, up to 320 kbps), built-in player, and trash."
    },
    tags: ["MediaRecorder", "Waveform Canvas", "320 kbps"]
  },
  {
    name: "Files",
    pkg: "com.fileslullaby.mg",
    version: "v5.3.13",
    apkUrl: "https://github.com/Johanes-mg/LullabyApps/releases/download/5.3.13/Files_com.fileslullaby.mg.apk",
    desc: {
      fr: "Gestionnaire de fichiers multi-onglets avec navigation par catégories, compression/extraction ZIP & TAR, visionneuse d'images, éditeur de texte et calcul MD5/SHA-256.",
      en: "Multi-tab file manager with category browsing, ZIP & TAR compression/extraction, built-in image viewer, text editor, and MD5/SHA-256 hashing."
    },
    tags: ["Multi-Tabs", "ZIP / TAR", "Text & Image Viewer"]
  }
];

const I18N = {
  fr: {
    nav_apps: "Applications",
    nav_philosophy: "Philosophie",
    nav_release: "Télécharger v5.3.13",
    hero_pill: "Kotlin • Jetpack Compose • 100 % Hors Ligne",
    hero_title: "Des applications Android essentielles, légères et sans compromis.",
    hero_desc:
      "Une suite d'applications modernes, intuitives et ultra-légères, pensée pour remplacer les outils préinstallés lourds — sans publicité, sans suivi et sans connexion Internet requise.",
    hero_cta_primary: "Télécharger la suite (v5.3.13)",
    hero_cta_secondary: "Explorer les 7 applications",
    apps_title: "Applications incluses dans la v5.3.13",
    apps_subtitle:
      "Toutes les applications sont unifiées sous la version 5.3.13, optimisées avec R8 et compatibles dès Android 6.0 (API 23).",
    download_apk: "Télécharger l'APK",
    phil_title: "Pourquoi LullabyApps ?",
    feat_1_title: "100 % Hors Ligne",
    feat_1_desc:
      "Aucune permission Internet inutile, aucun serveur distant, aucun compte requis. Vos données restent strictement sur votre téléphone.",
    feat_2_title: "Ultra-légères & Rapides",
    feat_2_desc:
      "Développées nativement en Kotlin et Jetpack Compose avec R8 Full Mode pour un démarrage instantané et une empreinte mémoire minimale.",
    feat_3_title: "Zéro Publicité, Zéro Tracking",
    feat_3_desc:
      "Aucun SDK publicitaire ni télémétrie. Une interface claire, soignée et pensée pour un usage quotidien fluide.",
    footer_tagline: "Colorons le monde au-delà des lignes."
  },
  en: {
    nav_apps: "Applications",
    nav_philosophy: "Philosophy",
    nav_release: "Download v5.3.13",
    hero_pill: "Kotlin • Jetpack Compose • 100% Offline",
    hero_title: "Essential Android apps, lightweight and uncompromising.",
    hero_desc:
      "A suite of modern, intuitive, and ultra-lightweight apps designed to replace bloated pre-installed tools — with zero ads, zero tracking, and no Internet connection required.",
    hero_cta_primary: "Download Suite (v5.3.13)",
    hero_cta_secondary: "Explore all 7 apps",
    apps_title: "Included Applications in v5.3.13",
    apps_subtitle:
      "All applications are unified under version 5.3.13, optimized with R8 Full Mode, and compatible with Android 6.0+ (API 23).",
    download_apk: "Download APK",
    phil_title: "Why LullabyApps?",
    feat_1_title: "100% Offline",
    feat_1_desc:
      "No unnecessary Internet permissions, no remote servers, no accounts required. Your data stays strictly on your device.",
    feat_2_title: "Ultra-Lightweight & Fast",
    feat_2_desc:
      "Built natively in Kotlin and Jetpack Compose with R8 Full Mode for instant startup and minimal memory footprint.",
    feat_3_title: "Zero Ads, Zero Tracking",
    feat_3_desc:
      "No ad SDKs or telemetry. A clean, focused interface crafted for smooth everyday use.",
    footer_tagline: "Let's color the world beyond the lines."
  }
};

let currentLang = "fr";

function renderApps() {
  const grid = document.getElementById("apps-grid");
  if (!grid) return;
  const dlLabel = I18N[currentLang].download_apk;
  grid.innerHTML = APPS.map(
    (app) => `
      <article class="app-card">
        <div class="app-card-head">
          <h3 class="app-title">${app.name}</h3>
          <span class="app-version">${app.version}</span>
        </div>
        <div class="app-pkg">${app.pkg}</div>
        <p class="app-desc">${app.desc[currentLang]}</p>
        <div class="app-tags">
          ${app.tags.map((t) => `<span class="app-tag">${t}</span>`).join("")}
        </div>
        <a href="${app.apkUrl}" class="app-download" download>${dlLabel}</a>
      </article>
    `
  ).join("");
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "fr" ? "EN" : "FR";
  renderApps();
}

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  applyLang(currentLang === "fr" ? "en" : "fr");
});

applyLang("fr");

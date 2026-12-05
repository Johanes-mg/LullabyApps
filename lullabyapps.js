"use strict";

(function () {
  var THEME_KEY = "lullabyapps_theme";
  var LANG_KEY = "lullabyapps_lang";
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");
  var themeColorMeta = document.getElementById("theme-color-meta");
  var langSelect = document.getElementById("lang-select");
  var appsGrid = document.getElementById("apps-grid");
  var footerNav = document.getElementById("footer-nav");
  var dialog = document.getElementById("app-dialog");
  var dialogClose = document.getElementById("dialog-close");
  var legalDialog = document.getElementById("legal-dialog");
  var privacyDialog = document.getElementById("privacy-dialog");
  var dialogImg = document.getElementById("dialog-img");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogPkg = document.getElementById("dialog-pkg");
  var dialogSummary = document.getElementById("dialog-summary");
  var dialogCategory = document.getElementById("dialog-category");
  var dialogVersion = document.getElementById("dialog-version");
  var dialogCompat = document.getElementById("dialog-compat");
  var dialogPermissions = document.getElementById("dialog-permissions");
  var dialogPrivacy = document.getElementById("dialog-privacy");
  var dialogFeatures = document.getElementById("dialog-features");

  var i18nNodes = document.querySelectorAll("[data-i18n]");

  var UI_TEXT = {
    fr: {
      skip_link: "Aller au contenu principal",
      hero_eyebrow: "Suite Android native · 100 % hors-ligne",
      hero_title: "Des applications essentielles, fluides et respectueuses de votre appareil.",
      hero_lead: "LullabyApps rassemble une suite grandissante d'outils Android du quotidien : photo, galerie, notes, musique et utilitaires système, conçus pour démarrer instantanément, fonctionner sans connexion et rester totalement exempts de publicité et de télémétrie.",
      hero_cta_primary: "Explorer la suite",
      hero_cta_secondary: "Voir les avantages",
      apps_eyebrow: "Catalogue évolutif",
      apps_title: "Les applications de la suite",
      badge_available: "Disponible",
      badge_soon: "Bientôt",
      status_in_dev: "En cours de développement",
      btn_download: "Télécharger",
      btn_specs: "Fiche technique",
      app_camera_name: "Appareil Photo",
      app_camera_desc: "Viseur sombre à fort contraste pensé pour déclencher vite et sans distraction. Contrôles de zoom, formats 1:1 à plein écran, retardateur, grille de cadrage et paramètres clairs directement accessibles.",
      app_camera_h1: "Viseur noir pur avec menu rapide glissant",
      app_camera_h2: "Ratios 1:1, 3:4, 9:16, Full et retardateur 3s / 5s / 10s",
      app_camera_h3: "Enregistrement direct en local sans permission internet",
      app_galerie_name: "Galerie",
      app_galerie_desc: "Visionneuse photo et vidéo rapide avec regroupement chronologique par jour, zoom par pincement sur la grille, albums intelligents, éditeur photo non destructif et corbeille locale récupérable.",
      app_galerie_h1: "Grille dynamique de 2 à 6 colonnes et défilement rapide",
      app_galerie_h2: "Éditeur intégré : rotation, miroir, contraste, lumière, couleur et chaleur",
      app_galerie_h3: "Corbeille locale 30 jours avec annulation instantanée (FR, EN, MG)",
      app_notes_name: "Notes",
      app_notes_desc: "Espace d'écriture et listes de tâches (To-Do) ultra-léger avec mode Aperçu à liens cliquables, carnets, épinglage, archivage, 5 thèmes AMOLED ou clair et sauvegardes portables ZIP et JSON.",
      app_notes_h1: "Bascule immédiate entre notes texte et listes de tâches",
      app_notes_h2: "Carnets, épinglage, archives, corbeille et 6 modes de tri",
      app_notes_h3: "Export et import ZIP et JSON (compatible Google Keep et Notally)",
      app_musique_name: "Musique",
      app_musique_desc: "Lecteur audio hors-ligne complet avec forme d'onde interactive, réglage en temps réel de la vitesse et de la hauteur, boucle A-B, éditeur de tags et pochettes, découpage et export audio modifié.",
      app_musique_h1: "Vitesse (50 % à 200 %) et hauteur (-24 à +12 demi-tons) liés ou indépendants",
      app_musique_h2: "Forme d'onde défilante, boucle A-B, fondu enchaîné et lecture sans blanc",
      app_musique_h3: "Éditeur de métadonnées et pochettes, découpage et export hors-ligne (FR, EN, ES)",
      app_files_name: "Fichiers",
      app_files_desc: "Explorateur de stockage local conçu pour naviguer, trier, rechercher et organiser vos dossiers rapidement, sans services cloud imposés ni analyse de vos documents.",
      app_files_h1: "Navigation directe par arborescence et tri naturel",
      app_files_h2: "Opérations locales rapides sur fichiers et dossiers",
      app_files_h3: "Interface sobre, hors-ligne et sans publicité",
      app_horloge_name: "Horloge",
      app_horloge_desc: "Réveil, minuteur et chronomètre natifs pensés pour la fiabilité au quotidien, avec une consommation énergétique minimale et une lisibilité immédiate de jour comme de nuit.",
      app_horloge_h1: "Alarmes fiables, minuteurs multiples et chronomètre précis",
      app_horloge_h2: "Mode sombre natif pensé pour l'usage nocturne",
      app_horloge_h3: "Zéro processus réseau en arrière-plan",
      app_mic_name: "Enregistreur",
      app_mic_desc: "Dictaphone vocal léger pour capturer des mémos, cours ou répétitions musicales directement sur votre stockage interne avec visualisation du niveau sonore en temps réel.",
      app_mic_h1: "Capture audio locale instantanée en un geste",
      app_mic_h2: "Organisation simple et renommage des enregistrements",
      app_mic_h3: "Confidentialité totale : vos voix restent sur l'appareil",
      benefits_eyebrow: "Avantages",
      benefits_title: "Pourquoi choisir LullabyApps",
      pillar1_title: "Zéro publicité",
      pillar1_desc: "Aucune bannière, aucun écran interstitiel et aucune suggestion commerciale. Chaque pixel sert uniquement l'action que vous êtes en train d'accomplir.",
      pillar2_title: "Confidentialité absolue",
      pillar2_desc: "Aucune permission internet, aucun SDK analytique, aucun compte requis. Vos photos, musiques, notes et enregistrements ne quittent jamais votre téléphone.",
      pillar3_title: "Rapidité sur tous les appareils",
      pillar3_desc: "Applications natives en Kotlin et Jetpack Compose optimisées avec R8 pour démarrer vite, limiter la mémoire utilisée et préserver votre batterie dès Android 6.0.",
      arch_eyebrow: "Conception native",
      arch_title: "Pensées pour la fluidité et l'autonomie",
      arch_p1: "Les applications préinstallées accumulent les services en arrière-plan, les synchronisations imposées et les écrans promotionnels. Chaque application LullabyApps recentre l'expérience sur l'essentiel avec des outils concrets et soignés.",
      arch_p2: "Toutes partagent la même exigence technique : compatibilité étendue dès Android 6.0 (API 23) jusqu'à Android 15 (API 35), fonctionnement 100 % hors-ligne, gestion rigoureuse de la mémoire et absence totale de dépendance aux services tiers.",
      evo_eyebrow: "Suite en expansion",
      evo_title: "Un écosystème vivant qui s'enrichit au fil du temps",
      evo_desc: "LullabyApps ne se limite pas à quatre applications. De nouveaux utilitaires essentiels, comme Fichiers, Horloge et Enregistreur, sont en préparation pour offrir un ensemble cohérent, rapide et homogène sur Android, toujours guidé par les mêmes promesses : légèreté, maîtrise locale et zéro distraction.",
      btn_close: "Fermer",
      dlg_cat: "Catégorie",
      dlg_status: "Statut",
      dlg_compat: "Compatibilité",
      dlg_perms: "Permissions",
      dlg_privacy: "Confidentialité",
      dlg_highlights: "Points forts",
      footer_legal: "Mentions légales",
      footer_privacy: "Politique de confidentialité",
      footer_copy: "Suite Android hors-ligne, sans publicité ni télémétrie.",
      legal_eyebrow: "Informations réglementaires",
      legal_title: "Mentions légales",
      legal_h1: "Éditeur du site",
      legal_p1: "Le portail LullabyApps est édité à titre indépendant sous la marque logicielle Lullaby. Ce site présente et centralise les applications Android natives de la suite LullabyApps.",
      legal_h2: "Propriété intellectuelle",
      legal_p2: "L'ensemble des textes, visuels, icônes, identités graphiques et applications présentés sur ce site sont protégés au titre de la propriété intellectuelle par Lullaby. Toute reproduction ou redistribution non autorisée est interdite sans accord préalable.",
      legal_h3: "Responsabilité",
      legal_p3: "Les informations publiées sur LullabyApps sont maintenues avec soin. Les applications sont conçues pour fonctionner localement sur l'appareil de l'utilisateur sans connexion requise. Il appartient à chaque utilisateur de sauvegarder régulièrement ses données locales (photos, notes, documents et fichiers audio).",
      priv_eyebrow: "Protection des données",
      priv_title: "Politique de confidentialité",
      priv_h1: "Site web LullabyApps",
      priv_p1: "Ce site web est entièrement statique. Il ne dépose aucun cookie publicitaire, n'intègre aucun script de mesure d'audience et ne transmet aucune donnée à des tiers. Seules vos préférences d'affichage (thème clair ou sombre et langue) peuvent être enregistrées localement dans le navigateur via localStorage.",
      priv_h2: "Applications Android LullabyApps",
      priv_p2: "L'ensemble des applications de la suite LullabyApps fonctionnent intégralement hors-ligne. Elles n'embarquent aucun SDK publicitaire, aucun module de télémétrie et aucun mécanisme de profilage. Aucune donnée personnelle, aucun fichier multimédia et aucune note ne quittent votre appareil.",
      priv_h3: "Permissions système",
      priv_p3: "Chaque application demande exclusivement les autorisations Android nécessaires à son fonctionnement local (par exemple : accès à la caméra pour Appareil Photo, accès aux médias locaux pour Galerie et Musique). Aucune permission internet n'est requise.",
      aria_to_dark: "Activer le mode sombre",
      aria_to_light: "Activer le mode clair"
    },
    en: {
      skip_link: "Skip to main content",
      hero_eyebrow: "Native Android suite · 100% offline",
      hero_title: "Essential apps built to stay fast and respect your device.",
      hero_lead: "LullabyApps brings together a growing suite of daily Android tools: camera, gallery, notes, music, and system utilities, crafted to launch instantly, work offline, and remain completely free of ads and telemetry.",
      hero_cta_primary: "Explore the suite",
      hero_cta_secondary: "See the benefits",
      apps_eyebrow: "Growing catalog",
      apps_title: "Applications in the suite",
      badge_available: "Available",
      badge_soon: "Soon",
      status_in_dev: "In development",
      btn_download: "Download",
      btn_specs: "Technical sheet",
      app_camera_name: "Camera",
      app_camera_desc: "High-contrast dark viewfinder built for fast, distraction-free shooting. Zoom controls, 1:1 to full-screen ratios, timer, framing grid, and clear settings directly at hand.",
      app_camera_h1: "Pure black viewfinder with slide-down quick menu",
      app_camera_h2: "1:1, 3:4, 9:16, Full ratios and 3s / 5s / 10s timer",
      app_camera_h3: "Direct local capture with zero internet permission",
      app_galerie_name: "Gallery",
      app_galerie_desc: "Fast photo and video browser with chronological day grouping, two-finger grid zoom, smart albums, non-destructive photo editor, and a recoverable local trash bin.",
      app_galerie_h1: "Dynamic 2 to 6 column grid with fast vertical scroller",
      app_galerie_h2: "Built-in editor: rotate, mirror, contrast, brightness, color, and warmth",
      app_galerie_h3: "30-day local trash with instant undo banner (FR, EN, MG)",
      app_notes_name: "Notes",
      app_notes_desc: "Ultra-lightweight workspace for text notes and To-Do lists with clickable-link Preview mode, notebooks, pinning, archiving, 5 AMOLED or light themes, and portable ZIP and JSON backups.",
      app_notes_h1: "Instant switch between text notes and interactive checklists",
      app_notes_h2: "Notebooks, pinning, archive, trash, and 6 sort modes",
      app_notes_h3: "Local ZIP and JSON export/import (Google Keep and Notally compatible)",
      app_musique_name: "Music",
      app_musique_desc: "Full-featured offline audio player with interactive waveform scrubbing, real-time speed and pitch control, A-B looping, tag and cover editor, audio trimmer, and modified track export.",
      app_musique_h1: "Linked or independent speed (50% to 200%) and pitch (-24 to +12 semitones)",
      app_musique_h2: "Scrolling waveform, A-B loop, crossfade, and gapless playback",
      app_musique_h3: "Tag and cover editor, clip trimming, and offline export (FR, EN, ES)",
      app_files_name: "Files",
      app_files_desc: "Local storage explorer designed to browse, sort, search, and organize folders quickly, without forced cloud sync or document scanning.",
      app_files_h1: "Direct folder tree navigation with natural sorting",
      app_files_h2: "Fast local operations on files and directories",
      app_files_h3: "Clean, offline, ad-free interface",
      app_horloge_name: "Clock",
      app_horloge_desc: "Native alarms, timers, and stopwatch built for everyday reliability, minimal battery draw, and effortless readability day and night.",
      app_horloge_h1: "Reliable alarms, multiple timers, and accurate stopwatch",
      app_horloge_h2: "Native dark mode tailored for night use",
      app_horloge_h3: "Zero background network processes",
      app_mic_name: "Recorder",
      app_mic_desc: "Lightweight voice recorder for capturing memos, lectures, or music rehearsals directly to internal storage with real-time level feedback.",
      app_mic_h1: "Instant one-tap local audio recording",
      app_mic_h2: "Simple organization and renaming of recordings",
      app_mic_h3: "Full privacy: your recordings never leave the device",
      benefits_eyebrow: "Benefits",
      benefits_title: "Why choose LullabyApps",
      pillar1_title: "Zero ads",
      pillar1_desc: "No banners, no interstitial screens, and no promotional suggestions. Every pixel stays dedicated to the task in front of you.",
      pillar2_title: "Absolute privacy",
      pillar2_desc: "No internet permission, no analytics SDK, no account required. Your photos, music, notes, and recordings never leave your phone.",
      pillar3_title: "Fast on every device",
      pillar3_desc: "Native Kotlin and Jetpack Compose apps optimized with R8 to launch quickly, keep memory usage low, and preserve battery life from Android 6.0 upward.",
      arch_eyebrow: "Native engineering",
      arch_title: "Built for speed and battery life",
      arch_p1: "Preinstalled apps accumulate background services, forced cloud sync, and promotional screens. Each LullabyApps utility refocuses the experience on practical, well-crafted essentials.",
      arch_p2: "All apps share the same technical standard: wide compatibility from Android 6.0 (API 23) to Android 15 (API 35), 100% offline operation, disciplined memory management, and zero third-party service dependencies.",
      evo_eyebrow: "Growing suite",
      evo_title: "A living ecosystem that keeps expanding",
      evo_desc: "LullabyApps goes beyond four apps. New daily utilities, including Files, Clock, and Recorder, are underway to form a consistent, fast Android suite guided by the same promises: lightness, local control, and zero distractions.",
      btn_close: "Close",
      dlg_cat: "Category",
      dlg_status: "Status",
      dlg_compat: "Compatibility",
      dlg_perms: "Permissions",
      dlg_privacy: "Privacy",
      dlg_highlights: "Key highlights",
      footer_legal: "Legal notice",
      footer_privacy: "Privacy policy",
      footer_copy: "Offline Android suite with zero ads and zero telemetry.",
      legal_eyebrow: "Regulatory information",
      legal_title: "Legal notice",
      legal_h1: "Publisher",
      legal_p1: "The LullabyApps portal is published independently under the Lullaby software brand. This site presents and centralizes the native Android applications of the LullabyApps suite.",
      legal_h2: "Intellectual property",
      legal_p2: "All texts, visuals, icons, graphic identities, and applications presented on this site are protected under intellectual property law by Lullaby. Any unauthorized reproduction or redistribution is prohibited without prior agreement.",
      legal_h3: "Responsibility",
      legal_p3: "Information published on LullabyApps is maintained carefully. The applications are designed to run locally on the user's device with no connection required. Users remain responsible for regularly backing up their local data (photos, notes, documents, and audio files).",
      priv_eyebrow: "Data protection",
      priv_title: "Privacy policy",
      priv_h1: "LullabyApps website",
      priv_p1: "This website is completely static. It sets no advertising cookies, includes no audience tracking scripts, and sends no data to third parties. Only your display preferences (light or dark theme and language) may be saved locally in your browser via localStorage.",
      priv_h2: "LullabyApps Android applications",
      priv_p2: "All applications in the LullabyApps suite operate completely offline. They include no ad SDKs, no telemetry modules, and no profiling mechanisms. No personal data, media files, or notes ever leave your device.",
      priv_h3: "System permissions",
      priv_p3: "Each application requests only the Android permissions strictly required for local operation (for example: camera access for Camera, local media access for Gallery and Music). No internet permission is required.",
      aria_to_dark: "Switch to dark mode",
      aria_to_light: "Switch to light mode"
    }
  };

  var APP_CATALOG = {
    fr: {
      camera: {
        name: "Appareil Photo",
        pkg: "com.cameralullaby.mg",
        icon: "images/camera.png",
        category: "Média",
        version: "Disponible (v5.3.13)",
        compat: "Android 6.0 à 15 (API 23-35)",
        permissions: "Caméra et stockage local uniquement",
        privacy: "100 % hors-ligne, sans publicité ni télémétrie",
        summary: "Application photo Android native à viseur noir pur et réglages clairs. Déclenchement rapide via CameraX, accès direct à la galerie et enregistrement immédiat dans le stockage local.",
        features: [
          "Viseur sombre haute lisibilité avec zoom, flash, HDR et changement d'objectif",
          "Menu rapide glissant : formats 1:1, 3:4, 9:16, Full et retardateur 3s, 5s ou 10s",
          "Outils intégrés : grille de cadrage, tilt-shift et retouche",
          "Aucune permission internet ni traitement cloud"
        ]
      },
      galerie: {
        name: "Galerie",
        pkg: "com.galerielullaby.mg",
        icon: "images/galerie.png",
        category: "Média",
        version: "Disponible (v5.3.13)",
        compat: "Android 6.0 à 15 (API 23-35)",
        permissions: "Médias locaux, EXIF et fond d'écran",
        privacy: "100 % hors-ligne, sans publicité ni télémétrie",
        summary: "Galerie photo et vidéo native rapide avec vue chronologique par jour, albums intelligents, éditeur photo non destructif et corbeille locale avec récupération.",
        features: [
          "Pincement à deux doigts sur la grille pour ajuster de 2 à 6 colonnes",
          "Albums automatiques (Favoris, Appareil photo, Vidéos, Captures) et albums personnalisés",
          "Éditeur photo : rotation +90°/+180°, miroir, contraste, luminosité, saturation et chaleur",
          "Corbeille locale 30 jours avec bannière d'annulation, thèmes clair/sombre et FR/EN/MG"
        ]
      },
      notes: {
        name: "Notes",
        pkg: "com.noteslullaby.mg",
        icon: "images/notes.png",
        category: "Productivité",
        version: "Disponible (v5.3.13)",
        compat: "Android 6.0 à 15 (API 23-35)",
        permissions: "Stockage privé et sélecteur système (SAF)",
        privacy: "100 % hors-ligne, sans publicité ni télémétrie",
        summary: "Carnet de notes et listes de tâches ultra-léger avec mode Aperçu à liens cliquables, carnets, thèmes AMOLED ou clair et sauvegardes locales complètes.",
        features: [
          "Bascule fluide entre notes texte et listes de tâches (To-Do List)",
          "Carnets, épinglage, archivage, corbeille, recherche instantanée et 6 tris",
          "Cinq thèmes intégrés (AMOLED Violet, Émeraude, Océan, Ambre et Clair Ardoise)",
          "Sauvegarde et restauration locales ZIP et JSON (import Google Keep et Notally)"
        ]
      },
      musique: {
        name: "Musique",
        pkg: "com.musiclullaby.mg",
        icon: "images/musique.png",
        category: "Média",
        version: "Disponible (v5.3.13)",
        compat: "Android 6.0 à 15 (API 23-35)",
        permissions: "Audio local, lecture arrière-plan et notifications média",
        privacy: "100 % hors-ligne, sans publicité ni télémétrie",
        summary: "Lecteur audio hors-ligne compatible MP3, FLAC, WAV, OGG, M4A, OPUS et AAC avec contrôle vitesse et hauteur, forme d'onde interactive, boucle A-B et outils d'édition intégrés.",
        features: [
          "Vitesse (50 % à 200 %) et hauteur (-24 à +12 demi-tons) liés ou indépendants",
          "Forme d'onde réelle défilante, boucle A-B, crossfade (0 à 12 s) et lecture gapless",
          "Navigation par dossiers, titres, artistes, albums, genres, récents et file réorganisable",
          "Éditeur de tags et pochettes, découpage d'extraits et export avec vitesse/pitch appliqués"
        ]
      }
    },
    en: {
      camera: {
        name: "Camera",
        pkg: "com.cameralullaby.mg",
        icon: "images/camera.png",
        category: "Media",
        version: "Available (v5.3.13)",
        compat: "Android 6.0 to 15 (API 23-35)",
        permissions: "Camera and local storage only",
        privacy: "100% offline, zero ads, zero telemetry",
        summary: "Native Android camera app with a pure black viewfinder and clean settings. Fast capture powered by CameraX, direct gallery shortcut, and immediate local storage saving.",
        features: [
          "High-contrast dark viewfinder with zoom, flash, HDR, and lens switch",
          "Slide-down quick menu: 1:1, 3:4, 9:16, Full ratios and 3s, 5s, or 10s timer",
          "Built-in tools: framing grid, tilt-shift, and retouch",
          "Zero internet permission and no cloud processing"
        ]
      },
      galerie: {
        name: "Gallery",
        pkg: "com.galerielullaby.mg",
        icon: "images/galerie.png",
        category: "Media",
        version: "Available (v5.3.13)",
        compat: "Android 6.0 to 15 (API 23-35)",
        permissions: "Local media, EXIF, and wallpaper",
        privacy: "100% offline, zero ads, zero telemetry",
        summary: "Fast native photo and video gallery with chronological day view, smart albums, non-destructive photo editor, and a recoverable local trash bin.",
        features: [
          "Two-finger pinch on the grid to adjust from 2 to 6 columns",
          "Automatic collections (Favorites, Camera, Videos, Screenshots) and custom albums",
          "Photo editor: +90/+180 rotation, mirror, contrast, brightness, saturation, and warmth",
          "30-day local trash with undo banner, light/dark themes, and FR/EN/MG support"
        ]
      },
      notes: {
        name: "Notes",
        pkg: "com.noteslullaby.mg",
        icon: "images/notes.png",
        category: "Productivity",
        version: "Available (v5.3.13)",
        compat: "Android 6.0 to 15 (API 23-35)",
        permissions: "Private storage and system file picker (SAF)",
        privacy: "100% offline, zero ads, zero telemetry",
        summary: "Ultra-lightweight notebook and To-Do list app featuring clickable-link Preview mode, notebooks, AMOLED or light themes, and complete local backups.",
        features: [
          "Instant toggle between text notes and interactive To-Do checklists",
          "Notebooks, pinning, archiving, trash, live search, and 6 sort options",
          "Five built-in themes (AMOLED Purple, Emerald, Ocean, Amber, and Light Slate)",
          "Local ZIP and JSON backup and restore (Google Keep and Notally import)"
        ]
      },
      musique: {
        name: "Music",
        pkg: "com.musiclullaby.mg",
        icon: "images/musique.png",
        category: "Media",
        version: "Available (v5.3.13)",
        compat: "Android 6.0 to 15 (API 23-35)",
        permissions: "Local audio, background playback, and media notifications",
        privacy: "100% offline, zero ads, zero telemetry",
        summary: "Offline audio player supporting MP3, FLAC, WAV, OGG, M4A, OPUS, and AAC with real-time speed and pitch control, interactive waveform, A-B looping, and built-in editing tools.",
        features: [
          "Linked or independent speed (50% to 200%) and pitch (-24 to +12 semitones)",
          "Real scrolling waveform, A-B loop, crossfade (0 to 12 s), and gapless playback",
          "Browse by folders, tracks, artists, albums, genres, recent, and reorderable queue",
          "Tag and cover editor, clip trimming, and export with speed/pitch applied"
        ]
      }
    }
  };

  var currentTheme = "light";
  var currentLang = "fr";
  var hasManualTheme = false;
  var darkMediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function readStorage(key) {
    try {
      var val = window.localStorage.getItem(key);
      if (val !== null) {
        return val;
      }
    } catch (err) {
      val = null;
    }
    try {
      return window.sessionStorage.getItem(key);
    } catch (err2) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      try {
        window.sessionStorage.setItem(key, value);
      } catch (err2) {
        return;
      }
    }
  }

  function updateThemeButton() {
    var isDark = currentTheme === "dark";
    var dict = UI_TEXT[currentLang] || UI_TEXT.fr;
    if (themeIcon) {
      themeIcon.src = isDark ? "images/clair.png" : "images/sombre.png";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggle.setAttribute("aria-label", isDark ? dict.aria_to_light : dict.aria_to_dark);
    }
  }

  function applyTheme(theme) {
    var target = theme === "dark" ? "dark" : "light";
    currentTheme = target;
    root.setAttribute("data-theme", target);
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", target === "dark" ? "#111210" : "#f6f6f3");
    }
    updateThemeButton();
  }

  function applyLanguage(lang) {
    var target = lang === "en" ? "en" : "fr";
    currentLang = target;
    root.setAttribute("lang", target);
    var dict = UI_TEXT[target];
    var i = 0;
    for (i = 0; i < i18nNodes.length; i += 1) {
      var node = i18nNodes[i];
      var key = node.getAttribute("data-i18n");
      if (key && dict[key]) {
        node.textContent = dict[key];
      }
    }
    if (langSelect) {
      langSelect.value = target;
    }
    updateThemeButton();
  }

  var savedTheme = readStorage(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    hasManualTheme = true;
    applyTheme(savedTheme);
  } else if (darkMediaQuery && darkMediaQuery.matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  if (darkMediaQuery && typeof darkMediaQuery.addEventListener === "function") {
    darkMediaQuery.addEventListener("change", function (event) {
      if (!hasManualTheme) {
        applyTheme(event.matches ? "dark" : "light");
      }
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === THEME_KEY && (event.newValue === "dark" || event.newValue === "light")) {
      hasManualTheme = true;
      applyTheme(event.newValue);
    } else if (event.key === LANG_KEY && (event.newValue === "fr" || event.newValue === "en")) {
      applyLanguage(event.newValue);
    }
  });

  var savedLang = readStorage(LANG_KEY);
  if (savedLang === "en" || savedLang === "fr") {
    applyLanguage(savedLang);
  } else {
    applyLanguage("fr");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      hasManualTheme = true;
      applyTheme(nextTheme);
      writeStorage(THEME_KEY, nextTheme);
    });
  }

  if (langSelect) {
    langSelect.addEventListener("change", function () {
      var nextLang = langSelect.value === "en" ? "en" : "fr";
      applyLanguage(nextLang);
      writeStorage(LANG_KEY, nextLang);
    });
  }

  function showDialog(el) {
    if (!el) {
      return;
    }
    if (typeof el.showModal === "function") {
      if (!el.open) {
        el.showModal();
      }
    } else {
      el.setAttribute("open", "");
    }
  }

  function hideDialog(el) {
    if (!el) {
      return;
    }
    if (typeof el.close === "function") {
      if (el.open) {
        el.close();
      }
    } else {
      el.removeAttribute("open");
    }
  }

  function bindDialogClose(el) {
    if (!el) {
      return;
    }
    el.addEventListener("click", function (event) {
      if (event.target === el) {
        hideDialog(el);
        return;
      }
      var closeBtn = event.target && event.target.closest ? event.target.closest("[data-close-dialog]") : null;
      if (closeBtn) {
        hideDialog(el);
      }
    });
  }

  function openAppDialog(appId) {
    var langCatalog = APP_CATALOG[currentLang] || APP_CATALOG.fr;
    var item = langCatalog[appId];
    if (!item || !dialog) {
      return;
    }
    dialogImg.src = item.icon;
    dialogImg.alt = item.name;
    dialogTitle.textContent = item.name;
    dialogPkg.textContent = item.pkg;
    dialogSummary.textContent = item.summary;
    dialogCategory.textContent = item.category;
    dialogVersion.textContent = item.version;
    dialogCompat.textContent = item.compat;
    dialogPermissions.textContent = item.permissions;
    dialogPrivacy.textContent = item.privacy;

    var fragment = document.createDocumentFragment();
    var i = 0;
    for (i = 0; i < item.features.length; i += 1) {
      var li = document.createElement("li");
      li.textContent = item.features[i];
      fragment.appendChild(li);
    }
    dialogFeatures.textContent = "";
    dialogFeatures.appendChild(fragment);
    showDialog(dialog);
  }

  if (appsGrid) {
    appsGrid.addEventListener("click", function (event) {
      var target = event.target && event.target.closest ? event.target.closest("[data-open-app]") : null;
      if (!target) {
        return;
      }
      var appId = target.getAttribute("data-open-app");
      if (appId) {
        openAppDialog(appId);
      }
    });
  }

  if (footerNav) {
    footerNav.addEventListener("click", function (event) {
      var target = event.target && event.target.closest ? event.target.closest("[data-open-dialog]") : null;
      if (!target) {
        return;
      }
      var targetId = target.getAttribute("data-open-dialog");
      if (targetId === "legal-dialog") {
        showDialog(legalDialog);
      } else if (targetId === "privacy-dialog") {
        showDialog(privacyDialog);
      }
    });
  }

  if (dialogClose && dialog) {
    dialogClose.addEventListener("click", function () {
      hideDialog(dialog);
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        hideDialog(dialog);
      }
    });
  }

  bindDialogClose(legalDialog);
  bindDialogClose(privacyDialog);
})();

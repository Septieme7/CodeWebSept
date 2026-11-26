# CodeWebSept v2 — Portfolio Cyberpunk & Expertise Systèmes

> Concepteur-Développeur Web/Mobile, Maintenance Matérielle, Réseaux LAN/WLAN, Fibre Optique FTTH et Cybersécurité — **By Seven (Ben Astier)**.

![Version](https://img.shields.io/badge/version-2.0.0-ff0033?style=plastic)
![HTML5](https://img.shields.io/badge/HTML5-Semantic-e34f26?style=plastic&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Cyberpunk_Architecture-1572b6?style=plastic&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6_Modules-f7df1e?style=plastic&logo=javascript)
![WebAudio](https://img.shields.io/badge/Audio-Web_Audio_API-ff6600?style=plastic)
![I18N](https://img.shields.io/badge/i18n-FR_%7C_EN-ffcc00?style=plastic)
![Vite](https://img.shields.io/badge/Vite-8.3.0-646cff?style=plastic&logo=vite)
![License](https://img.shields.io/badge/license-Proprietary-darkred?style=plastic)

**CodeWebSept v2** est la refonte modulaire haute performance du portfolio officiel de **Ben Astier (By Seven)**. Conçu sans framework lourd en **HTML5 sémantique**, **CSS3 modulaire** et **JavaScript ES6 natif**, ce projet associe l'identité visuelle Cyberpunk originelle (particules géométriques sur Canvas 2D, triosphères flottantes, curseur différentiel temps réel et modale de zoom) à une ingénierie moderne : bascule de thème tri-état (**Light**, **Sunset**, **Dark**) avec synthèse sonore procédurale via **Web Audio API**, internationalisation instantanée (**FR / EN**), bouton de remontée à triple chevron dynamique et scripts d'automatisation Windows 11.

![Banner](./assets/images/footsept1.png)

---

## Table des matières

* **[Fonctionnalités principales](#fonctionnalités-principales)**
* **[Modules métier et sections du portfolio](#modules-métier-et-sections-du-portfolio)**
* **[Architecture du projet](#architecture-du-projet)**
* **[Technologies et pile technique](#technologies-et-pile-technique)**
* **[Installation et déploiement](#installation-et-déploiement)**
* **[Système UI / UX, Thèmes et Moteur Audio](#système-ui--ux-thèmes-et-moteur-audio)**
* **[Internationalisation FR / EN](#internationalisation-fr--en)**
* **[Configuration et stockage local](#configuration-et-stockage-local)**
* **[Scripts NPM et automatisation Windows 11](#scripts-npm-et-automatisation-windows-11)**
* **[Bonus et Easter Eggs](#bonus-et-easter-eggs)**
* **[Contribution](#contribution)**
* **[Licence](#licence)**
* **[Remerciements](#remerciements)**
* **[Support et contact](#support-et-contact)**

---

## Fonctionnalités principales

### Expérience visuelle et moteur graphique

* **Canvas 2D Cyberpunk temps réel** : Génération procédurale de particules géométriques (cercles, triangles, carrés en rotation) reliées par un maillage neuronal dynamique lorsque la distance inter-particules est inférieure à `150px`.
* **Images flottantes multi-échelles** : Intégration de 5 calques graphiques (`picSept1.png` à `picSept5.png`) animés selon une trajectoire sinusoïdale indépendante avec rebond sur les bordures du viewport.
* **Curseur différentiel matériel** : Double pointeur personnalisé (`.cursor-dot` et `.cursor-ring`) utilisant `translate3d`, `will-change` et `mix-blend-mode: difference` avec détection automatique des périphériques tactiles (`@media (hover: hover)`).
* **Iconographie vectorielle SVG unifiée** : Remplacement intégral des caractères emojis par des tracés vectoriels SVG inline partageant la couleur d'accentuation dynamique `var(--accent-2)`.

### Thématisation tri-position et design sonore

* **Sélecteur radiogroup à 3 états** : Passage fluide entre les modes **Light** (clair haute lisibilité), **Sunset** (crépuscule cyber-pourpre intermédiaire) et **Dark** (noir profond et vert terminal) avec synchronisation stricte entre `data-mood` et `data-theme`.
* **Synthétiseur Web Audio API embarqué** : Génération acoustique 100 % procédurale sans chargement de fichiers MP3/WAV externes (carillon cristallin en mode Light, bourdonnement filtré en mode Sunset, cloche grave en mode Dark).
* **Déverrouillage audio iOS / Desktop** : Gestion transparente de `navigator.audioSession` et boucle WAV silencieuse en mémoire pour garantir la réactivité sonore dès la première interaction.

### Ergonomie, navigation et internationalisation

* **Switch linguistique FR / EN** : Bascule instantanée sans rechargement entre le français (langue par défaut) et l'anglais, couvrant l'intégralité des sections, cartes, descriptions et attributs d'accessibilité.
* **Bouton retour en haut à 3 chevrons** : Apparition automatique au-delà de `300px` de défilement vertical avec animation en vague de trois chevrons colorés dynamiquement via `var(--accent-2)`.
* **Modale de zoom centrée** : Agrandissement interactif au clic sur les cartes des sections **Compétences** et **Hobby Personnel** avec flou d'arrière-plan (`backdrop-filter: blur(8px)`) et fermeture au clavier (`Escape`).

---

## Modules métier et sections du portfolio

### 1. En-tête et barre de contrôle (`#mainHeader`)

Barre de navigation fixe avec effet verre dépoli, logo animé par double écrêtage CSS (`glitch-text`) et centre de contrôle utilisateur.

* **Champs et contrôles disponibles** :
  * Logo textuel `CodeWebSept` et signature `By Seven`.
  * Liens d'ancrage : `Contact`, `Compétences`, `Services`, `Hobby`, `Créations`.
  * Sélecteur de langue `.lang-switch` (`FR`, `EN`).
  * Sélecteur de thème `.toggle` (`light`, `sunset`, `dark`) et bouton `.sound`.
  * Bouton plein écran `#fullscreenToggle` et bouton mobile `#menuToggle`.
* **Comportements UI et détails techniques** :
  * Ombre portée dynamique activée dès `50px` de défilement vertical.
  * Navigation clavier complète sur le groupe radio (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`).

### 2. Section Hero (`#hero`)

Écran d'accueil principal présentant l'identité de **Ben Astier** et sa pile technologique.

* **Champs disponibles** :
  * Titre principal `.hero-title` avec dégradé animé `.name-highlight`.
  * Sous-titre métier `.hero-subtitle` et description `.hero-description`.
  * Grille de 12 badges technologiques (`.tech-badge`) : `HTML`, `CSS`, `JavaScript`, `~Java`, `Tailwind`, `GitHub`, `npm`, `VS Code`, `MarkDown`, `PhotoShop`, `PHP`, `MySQL`.
* **Comportements UI et détails techniques** :
  * Effet parallaxe calculé au défilement (`translateY(scrolled * 0.3px)`) avec atténuation progressive de l'opacité.

### 3. Module Contact (`#contact`)

Cartes d'entrée en relation directe avec effets de lueur directionnelle.

* **Champs disponibles** :
  * Carte Email : lien `mailto:codewebsept@gmail.com`.
  * Carte WhatsApp : lien externe sécurisé **[WhatsApp Direct](https://wa.me/33617015765)**.
* **Comportements UI et détails techniques** :
  * Survol avec élévation `translateY(-5px) scale(1.02)` et activation du calque `.card-glow`.

### 4. Module Compétences (`#competences`)

Grille responsive de 6 domaines d'expertise matérielle, logicielle et réseau.

* **Domaines couverts** :
  * **Android** : Root, réparations hardware, déblocage BootLoader, RAZ, mises à jour, ByPass.
  * **Windows** : Maintenance, réparation, évolution matérielle, optimisation système, licences, devis.
  * **Macintosh** : Installation et restauration de systèmes macOS selon compatibilité matérielle.
  * **Linux** : Déploiement de distributions GNU/Linux incluant KaliLinux.
  * **LAN & WLAN** : Configuration routeurs/modems, monitoring, NAS, switches, baies de brassage, serveurs.
  * **FTTH - Fibre Optique** : Pose de PTO, tirage de ligne et optimisation de l'atténuation optique.
* **Comportements UI et détails techniques** :
  * Chaque carte (`.competence-card`) est cliquable (`cursor: zoom-in`) et affiche une icône SVG de loupe au survol avant d'ouvrir la modale `#zoomContainer`.

### 5. Module Services (`#services`)

Liste structurée des 6 prestations professionnelles proposées aux particuliers et entreprises.

* **Prestations listées** :
  * Développement Web & Mobile
  * Maintenance & Réparation PC
  * Réparation Smartphones
  * Configuration Réseaux
  * Installation Fibre Optique
  * Sécurité Informatique

### 6. Module Hobby Personnel (`#hobby`)

Présentation transparente des travaux de recherche, de rétro-ingénierie et d'électronique réalisés dans un cadre légal.

* **Thématiques détaillées** :
  * **Bornes d'Arcade** : Conception de bornes et configuration de FrontEnds (Batocera, EmulationStation, RetroArch, Recalbox, LaunchBox/BigBox, Pegasus).
  * **Exploits Consoles** : Recherche sur PS2, PS3, PS4, PS5 et serveurs PSN locaux/distants pour homebrews.
  * **Monitoring Réseaux** : Analyse de trafic LAN/WLAN et développement expérimental.
  * **Drones** : Assemblage et réparation de drones à partir de composants récupérés.
  * **Électronique** : Prototypage sur Raspberry Pi, Arduino et expérimentation de signal sur Flipper Zero.
  * **Crypto & Exploration** : Gestion de portefeuilles cryptographiques et exploration des réseaux Tor et Newsgroups.

### 7. Module Créations (`#creations`)

Vitrine interactive regroupant 23 réalisations, guides techniques, applications web et dépôts open-source.

* **Projets exposés** :
  * **[Deep-Pass](https://github.com/Septieme7/Deep-Pass-Password-Manager.git)** : Gestionnaire de mots de passe sécurisé.
  * **[Shizuku Rec Call](https://septieme7.github.io/Shizuku-Rec-Call/)** : Enregistrement d'appels via Shizuku (**[Dépôt GitHub](https://github.com/Septieme7/Shizuku-Rec-Call)**).
  * **[Intermec SG20T Guide](https://septieme7.github.io/Intermec-SG20T-Guide/)** : Guide de configuration scanner Intermec SG20T (**[Dépôt GitHub](https://github.com/Septieme7/Intermec-SG20T-Guide.git)**).
  * **[Supabase Backup Guide](https://septieme7.github.io/Supabase-Backup-Guide/)** : Guide de sauvegarde et restauration Supabase (**[Dépôt GitHub](https://github.com/Septieme7/Supabase-Backup-Guide.git)**).
  * **[iCarsoft Guide](https://septieme7.github.io/iCarsoft-Guide/)** : Guide complet de diagnostic auto iCarsoft (**[Dépôt GitHub](https://github.com/Septieme7/iCarsoft-Guide.git)**).
  * **[Guide PS3 Dev Mohasi](https://septieme7.github.io/Guide-PS3-Dev-Mohasi/)** : Documentation et guide développement PS3 (**[Dépôt GitHub](https://github.com/Septieme7/Guide-PS3-Dev-Mohasi.git)**).
  * **[Guide PS3 PS2 Classics](https://septieme7.github.io/Guide-PS3-PS2-Classics/)** : Guide de conversion et lancement PS2 Classics sur PS3 (**[Dépôt GitHub](https://github.com/Septieme7/Guide-PS3-PS2-Classics.git)**).
  * **[PS3 Aides By LvSs7](https://septieme7.github.io/Ps3-Aides-By-LvSs7/)** : Portail d'aides, tutoriels et ressources PS3 (**[Dépôt GitHub](https://github.com/Septieme7/Ps3-Aides-By-LvSs7.git)**).
  * **[PS3 Serveurs & XLink Kai](https://septieme7.github.io/PS3-Server_prives-et-XLink_Kai/)** : Serveurs privés PS3 et configuration XLink Kai (**[Dépôt GitHub](https://github.com/Septieme7/PS3-Server_prives-et-XLink_Kai.git)**).
  * **[Devis Pro V2](https://septieme7.github.io/Devis-Pro-V2/)** : Générateur professionnel de devis et facturation (**[Dépôt GitHub](https://github.com/Septieme7/Devis-Pro-V2.git)**).
  * **[CleanFiles v2](https://septieme7.github.io/CleanFiles-v2/index.html)** : Outil avancé de nettoyage et gestion de fichiers (**[Dépôt GitHub](https://github.com/Septieme7/CleanFiles-v2.git)**).
  * **[Conso Comptoir](https://septieme7.github.io/Conso-Comptoir/)** : Gestionnaire interactif de consommations au comptoir (**[Dépôt GitHub](https://github.com/Septieme7/Conso-Comptoir.git)**).
  * **[Clavier AZERTY](https://septieme7.github.io/Clavier-AZERTY-Fran-ais/)** : Clavier virtuel français interactif (**[Dépôt GitHub](https://github.com/Septieme7/Clavier-AZERTY-Fran-ais.git)**).
  * **[Background Tuning](https://septieme7.github.io/Background-Tunning/)** : Éditeur d'arrière-plans dynamiques (**[Dépôt GitHub](https://github.com/Septieme7/Background-Tunning.git)**).
  * **[DeepBuzz](https://septieme7.github.io/DeepBuzz/)** : Jeu de réflexion interactif (**[Dépôt GitHub](https://github.com/Septieme7/DeepBuzz.git)**).
  * **[Java Pas Bien](https://septieme7.github.io/JAVA-pas-bien/)** : Expérimentations avancées Java (**[Dépôt GitHub](https://github.com/Septieme7/JAVA-pas-bien.git)**).
  * **[PayDay 7](https://septieme7.github.io/PayDay7/)** : Calculateur de paie et de budget (**[Dépôt GitHub](https://github.com/Septieme7/PayDay7.git)**).
  * **[PassWORLD](https://septieme7.github.io/PassWORLD/)** : Générateur et vérificateur de mots de passe (**[Dépôt GitHub](https://github.com/Septieme7/PassWORLD.git)**).
  * **[SoundBoard 7](https://septieme7.github.io/SoundBoard7/)** : Table de mixage sonore interactive (**[Dépôt GitHub](https://github.com/Septieme7/SoundBoard7.git)**).
  * **[Dice 7000](https://septieme7.github.io/Dice-7000/)** : Simulateur de dés avec animations 3D (**[Dépôt GitHub](https://github.com/Septieme7/Dice-7000.git)**).
  * **[Pilules Matrix](https://septieme7.github.io/Pilules-Matrix7/)** : Effet visuel Matrix avec particules (**[Dépôt GitHub](https://github.com/Septieme7/Pilules-Matrix7.git)**).
  * **[BlackJack 7](https://septieme7.github.io/blackjack7/)** : Jeu de BlackJack avec interface cyberpunk (**[Dépôt GitHub](https://github.com/Septieme7/blackjack7.git)**).
  * **[BenTrix7 Horloge](https://septieme7.github.io/BenTrix7-Horloge1/)** : Horloge numérique avec effets visuels (**[Dépôt GitHub](https://github.com/Septieme7/BenTrix7-Horloge1.git)**).

---

## Architecture du projet

L'arborescence respecte strictement la règle de modularisation : aucun fichier CSS ou JavaScript ne dépasse la limite des 500 lignes.

```text
CodeWebSept/
├── index.html                      # Point d'entrée HTML5 sémantique (sans CSS/JS inline, 100 % SVG)
├── site.webmanifest                # Manifeste PWA (noms, couleurs, icônes Android/Favicon)
├── .gitignore                      # Règles d'exclusion Git (Node, OS, IDE, archives, fichiers perso)
├── package.json                    # Scripts de développement, build et prévisualisation Vite
├── vite.config.ts                  # Configuration du serveur Vite et copie des assets
├── start-dev.bat                   # Script interactif Windows 11 pour le mode DEV (port 4007)
├── start-prod.bat                  # Script interactif Windows 11 pour le mode PROD (port 4008)
├── README.md                       # Documentation technique et architecturale complète
├── README_LIGHT.md                 # Présentation synthétique orientée vitrine GitHub
└── assets/
    ├── css/
    │   ├── style.css               # Point d'entrée CSS regroupant les 4 sous-modules
    │   ├── style-base.css          # Variables :root, thèmes Dark/Sunset/Light, reset, curseur (< 500 lignes)
    │   ├── style-layout.css        # Structure Header, Hero, grilles de cartes, modale zoom, Footer (< 500 lignes)
    │   ├── style-theme.css         # Styles du toggle 3 états, glyphes SVG animés, switch FR/EN, flèche 3 chevrons (< 500 lignes)
    │   └── style-responsive.css    # Media queries (Mobile, Tablette, Desktop, 2K, 4K) et accessibilité (< 500 lignes)
    ├── js/
    │   ├── script.js               # Chargeur principal ES6 important les modules fonctionnels
    │   ├── darkmode.js             # Logique du toggle Light/Sunset/Dark et synthétiseur Web Audio API (< 500 lignes)
    │   ├── menu.js                 # Dictionnaire I18N (fr/en), switch linguistique, menu burger, plein écran (< 500 lignes)
    │   ├── scroll.js               # Bouton retour en haut, révélations au scroll, parallaxe et ancres (< 500 lignes)
    │   └── main.js                 # Moteur Canvas 2D, images flottantes, curseur lissé et modale de zoom (< 500 lignes)
    ├── html/
    │   ├── flyer-codewebsept.html          # Flyer promotionnel A4 imprimable avec QR Code
    │   └── flyer-codewebseptBeta0.0.1.html # Version A5 historique du flyer promotionnel
    ├── images/
    │   ├── picSept1.png            # Image flottante Canvas 1 (Logo Batman/Superman)
    │   ├── picSept2.png            # Image flottante Canvas 2 (Secret St Louis)
    │   ├── picSept3.png            # Image flottante Canvas 3 (Orko)
    │   ├── picSept4.png            # Image flottante Canvas 4 (Minus et Cortex)
    │   ├── picSept5.png            # Image flottante Canvas 5 (UFO Robo Grendizer)
    │   ├── footsept1.png           # Texture d'arrière-plan du pied de page et bannière
    │   └── Flyer-Black.png         # Aperçu visuel du flyer promotionnel
    ├── sound/
    │   └── .gitkeep                # Dossier réservé (les sons du thème sont générés via Web Audio API)
    └── icon/
        ├── apple-touch-icon.png    # Icône iOS 180x180
        ├── android-chrome-192x192.png # Icône PWA Android 192x192
        ├── android-chrome-512x512.png # Icône PWA Android 512x512
        ├── favicon-32x32.png       # Favicon standard 32x32
        ├── favicon-16x16.png       # Favicon standard 16x16
        └── favicon.ico             # Favicon universel navigateur
```

---

## Technologies et pile technique

### Frontend & Standards Web

| Technologie | Version | Rôle dans le projet |
| --- | --- | --- |
| HTML5 Sémantique | Standard Living | Structure documentaire (`header`, `nav`, `main`, `section`, `article`, `footer`) et attributs ARIA |
| CSS3 Modulaire | Niveau 4 | Variables dynamiques par thème, Grid, Flexbox, animations `@keyframes`, `clamp()` |
| JavaScript (ES6+) | ECMAScript 2022 | Modules natifs, manipulation DOM, gestion d'état local et événements passifs |
| Canvas 2D API | HTML5 Native | Rendu matériel 60 FPS du réseau de particules et des 5 images flottantes |
| Web Audio API | W3C Standard | Synthèse sonore temps réel (oscillateurs, filtres Biquad, enveloppes de gain) |
| SVG Inline | 1.1 / 2.0 | Iconographie vectorielle monochrome pilotée par `var(--accent-2)` et glyphes animés |

### Outils de Build, Serveur & Environnement

| Outil / Environnement | Version | Rôle dans le projet |
| --- | --- | --- |
| Vite | ^8.3.0 | Serveur de développement rapide, bundling de production et serveur de prévisualisation |
| Node.js | >= 18.0.0 | Exécution de l'environnement de build et gestionnaire de paquets npm |
| Windows CMD Batch | Windows 11 | Scripts interactifs `start-dev.bat` (port 4007) et `start-prod.bat` (port 4008) |
| Web App Manifest | W3C PWA | Configuration d'installation sur mobile et ordinateur (`site.webmanifest`) |

---

## Installation et déploiement

### 1. Installation locale des dépendances

> Terminal : PowerShell Windows ou Bash Linux/macOS

1. Cloner le dépôt du projet et se placer à la racine :

```bash
git clone https://github.com/Septieme7/CodeWebSept.git
cd CodeWebSept
```

2. Installer les dépendances Node.js si l'environnement Vite est utilisé :

```bash
npm install
```

### 2. Lancement en mode Développement (Port 4007)

Sous Windows 11, double-cliquez sur `start-dev.bat` ou exécutez la commande suivante :

```bash
npm run dev -- --port 4007
```

Le serveur de développement écoute alors sur **[http://localhost:4007](http://localhost:4007)**.

### 3. Build et prévisualisation en mode Production (Port 4008)

Sous Windows 11, double-cliquez sur `start-prod.bat` ou exécutez séquentiellement :

```bash
npm run build
npm run preview -- --port 4008
```

Le serveur de production prévisualise le dossier compilé sur **[http://localhost:4008](http://localhost:4008)**.

---

## Système UI / UX, Thèmes et Moteur Audio

### Palette de couleurs CSS par thème

Le projet définit trois univers chromatiques complets appliqués sur la balise racine `html[data-theme]` :

```css
/* Mode Dark (Cyberpunk originel - par défaut) */
[data-theme="dark"] {
  --bg: #0a0a0a;
  --surface: #1a0a0a;
  --text-primary: #00ff00;
  --accent-1: #ff0033;
  --accent-2: #ff6600;
  --accent-3: #ffcc00;
}

/* Mode Sunset (3ème couleur intermédiaire crépusculaire) */
[data-theme="sunset"] {
  --bg: #1e112a;
  --surface: #2c183e;
  --text-primary: #ffeef8;
  --accent-1: #ff2a6d;
  --accent-2: #ff7b00;
  --accent-3: #ffd000;
}

/* Mode Light (Clair haute lisibilité) */
[data-theme="light"] {
  --bg: #f5f7fa;
  --surface: #2c3e50;
  --text-primary: #ffffff;
  --accent-1: #c0392b;
  --accent-2: #d35400;
  --accent-3: #f39c12;
}
```

### Bouton Retour en haut à 3 chevrons

Le bouton `#backToTop` utilise exclusivement la variable `var(--accent-2)` pour dessiner ses trois chevrons orientés à `+45deg`, garantissant une harmonie immédiate lors du basculement entre **Light**, **Sunset** et **Dark**.

### Responsive Design (5 Breakpoints dédiés)

* **Mobile** : `@media (max-width: 767px)` — Navigation tiroir hamburger, grilles monocanal et bouton audio compact.
* **Tablette** : `@media (min-width: 768px) and (max-width: 1023px)` — Grilles à 2 colonnes pour les compétences, hobbies et créations.
* **Desktop** : `@media (min-width: 1024px) and (max-width: 1439px)` — Conteneur calibré à `1180px`.
* **2K** : `@media (min-width: 1440px) and (max-width: 2559px)` — Conteneur étendu à `1360px`.
* **4K** : `@media (min-width: 2560px)` — Typographie racine à `18px` et conteneur large à `1680px`.

---

## Internationalisation FR / EN

Le module `assets/js/menu.js` embarque un dictionnaire `I18N` strictement limité aux clés `fr` et `en` :

* **Langue par défaut** : Français (`fr`).
* **Mécanisme** : Sélection de tous les nœuds porteurs de l'attribut `data-i18n`, remplacement sécurisé via `textContent`, mise à jour de `<html lang="...">`, bascule de l'attribut `aria-current="true"` sur le bouton actif et synchronisation du libellé du bouton sonore (`Son activé` / `Sound on`).

---

## Configuration et stockage local

Aucune base de données distante ni clé d'API côté client n'est requise pour le fonctionnement du portfolio. Les préférences utilisateur sont persistées dans le navigateur via `localStorage` :

| Clé `localStorage` | Valeurs possibles | Valeur par défaut | Description |
| --- | --- | --- | --- |
| `lucy-theme` | `light`, `sunset`, `dark` | Détection `prefers-color-scheme` ou `dark` | Thème visuel et position du knob actif |
| `lucy-theme-sound` | `on`, `off` | `on` | Activation ou coupure du synthétiseur Web Audio API |
| `site-lang` | `fr`, `en` | `fr` | Langue d'affichage de l'interface |

---

## Scripts NPM et automatisation Windows 11

### Commandes NPM standards

```bash
# Démarrer le serveur de développement Vite
npm run dev

# Générer le build de production optimisé dans dist/
npm run build

# Prévisualiser le build de production
npm run preview
```

### Scripts Batch Windows 11 (`start-dev.bat` & `start-prod.bat`)

Les deux scripts `.bat` situés à la racine offrent un menu interactif en console CMD pur (sans caractères accentués ni emojis pour éviter tout défaut d'encodage ANSI/UTF-8) :

1. Vérification automatique de la présence de `node`, `npm`, `package.json` et installation automatique de `node_modules` si absent.
2. Option `1` : Lancement du serveur sur le port dédié (**4007** en DEV, **4008** après build en PROD).
3. Option `2` : Exécution des vérifications de debug.
4. Option `3` : Fermeture propre du processus (`exit /b 0`).

---

## Bonus et Easter Eggs

* **Inspection des cartes au clic** : Cliquer sur n'importe quelle carte des sections **Compétences** ou **Hobby Personnel** ouvre une vue modale agrandie au centre de l'écran.
* **API Audio exposée** : L'objet global `window.themeSounds` est accessible depuis la console développeur du navigateur pour tester individuellement les presets acoustiques (`chime`, `bell`, `musicbox`, `swell`, `hum`, `windchime`, `pings`, `deepbell`, `twinkle`).
* **Halo réactif sur le Canvas** : Sur ordinateur, le déplacement du curseur génère un halo radial de `50px` qui illumine subtilement la toile de fond cyberpunk.

---

## Contribution

Les améliorations respectant la charte Cyberpunk et l'architecture modulaire sans framework sont les bienvenues :

1. Créer un fork du dépôt **[CodeWebSept sur GitHub](https://github.com/Septieme7)**.
2. Créer une branche dédiée :

```bash
git checkout -b feature/amelioration-module
```

3. Vérifier qu'aucun fichier CSS ou JS ne dépasse 500 lignes et qu'aucun style ou script inline n'a été introduit.
4. Valider les modifications avec un message de commit explicite :

```bash
git commit -m "feat: description claire de l'amelioration"
```

5. Pousser la branche et ouvrir une Pull Request.

---

## Licence

Ce projet et son identité graphique **CodeWebSept - By Seven** sont la propriété de **Ben Astier**. Tous droits réservés. L'utilisation du code à des fins d'étude est autorisée avec mention explicite de l'auteur.

---

## Remerciements

* **Ben Astier (By Seven)** pour la direction artistique Cyberpunk, l'architecture système et les projets présentés dans la galerie des créations.
* La communauté open-source autour des standards **W3C Web Audio API**, **HTML5 Canvas** et **SVG**.

---

## Support et contact

Pour toute demande de prestation (développement web/mobile, maintenance PC/Mac/Linux/Android, installation réseau ou fibre optique FTTH) ou tout signalement technique :

* **Email direct** : **[codewebsept@gmail.com](mailto:codewebsept@gmail.com)**
* **WhatsApp** : **[Contacter sur WhatsApp](https://wa.me/33617015765)**
* **Profil GitHub** : **[Septieme7 sur GitHub](https://github.com/Septieme7)**

---

<div align="center">

### CodeWebSept v2 — L'alliance du code, du matériel et de l'esthétique Cyberpunk

![Cyberpunk](https://img.shields.io/badge/Style-Cyberpunk_v2-ff0033?style=plastic)
![Ports](https://img.shields.io/badge/Ports-DEV_4007_%7C_PROD_4008-ff6600?style=plastic)
![Status](https://img.shields.io/badge/Status-Production_Ready-00cc00?style=plastic)

Fait avec <span style="font-size: 2em;">💖</span> et passion By **[LvSs7](https://github.com/Septieme7)**

</div>

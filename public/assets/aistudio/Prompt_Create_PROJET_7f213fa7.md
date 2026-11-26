# 🔥 Prompt Premium — Générateur de Site Web Full Stack Statique Moderne

## 📌 Contexte

Tu dois créer un site web complet en suivant 

 l'architecture logique fournie
 les bonnes pratiques modernes
 HTML5 sémantique
 responsive design
 accessibilité
 SEO
 performances optimisées

Tu dois produire 

 tous les fichiers textes complets
 l'arborescence exacte
 le HTML
 le CSS
 le JavaScript
 le manifest
 le `.gitignore`
 les fichiers `README.md` et `README_LIGHT.md`
 les scripts `.bat` de lancement Windows
 les placeholders nécessaires
 les instructions pour les ressources manquantes

---

# 0️⃣ Règles absolues de formatage Markdown (à respecter impérativement)

Ces règles s'appliquent à toute sortie textuelle (README, réponses, documentation générée). Elles évitent les cassures d'affichage dans l'interface de chat.

1. ENVELOPPEMENT  Tu dois obligatoirement envelopper TOUT document Markdown généré à l'intérieur d'un bloc de code délimité par 4 backticks (````markdown au début, et ```` à la toute fin). Cela empêche l'interface du chat de casser les triples backticks internes.
2. BLOCS DE CODE  Utilise des triples backticks (```) avec le langage approprié (`bash`, `powershell`, `python`, `html`, `css`, `js`, `bat`) pour chaque commande ou script.
3. ESPACEMENT  Tu dois impérativement laisser UNE LIGNE VIDE avant le début d'un bloc de code, et UNE LIGNE VIDE après la fermeture d'un bloc de code. Ne colle jamais de texte sur la même ligne que les backticks de fermeture.
4. TITRES  Utilise la hiérarchie Markdown stricte (`#` pour le titre principal, `##` pour les parties, `###` pour les sous-parties).
5. CITATIONS  Pour indiquer le terminal ou l'OS (ex  Terminal  PowerShell Windows), utilise le format citation (``) et non des crochets.
6. TABLEAUX  Si tu utilises un tableau, formate-le avec la ligne de séparation (` ---  --- `) obligatoire pour qu'il s'affiche correctement.
7. LISTES  Utilise des astérisques (``) pour les listes à puces et des chiffres (`1.`, `2.`) pour les listes ordonnées.

TON OBJECTIF  Produire un code source brut, prêt à être copié-collé via le bouton Copier de l'interface, sans aucune modification ni perte de balise.

---

# 📁 Architecture obligatoire

```text
NomDuProjet
├── index.html
├── site.webmanifest
├── .gitignore
├── README.md
├── README_LIGHT.md
├── start-dev.bat
├── start-prod.bat
├── assets
│   ├── css
│   │   └── style.css
│   │
│   ├── js
│   │   └── script.js
│   │
│   ├── html
│   │   └── (pages secondaires optionnelles)
│   │
│   ├── images
│   │   └── (placeholders si aucune image fournie)
│   │
│   ├── sound
│   │   └── .gitkeep
│   │
│   └── icon
│       ├── apple-touch-icon.png
│       ├── favicon-16x16.png
│       ├── favicon-32x32.png
│       ├── android-chrome-512x512.png
│       ├── android-chrome-192x192.png
│       └── favicon.ico
```

---

# 🔧 Consignes techniques générales

## ✅ HTML5 Sémantique

Utiliser impérativement 

```html
header
nav
main
section
article
footer
```

---

## ✅ Responsive Design

Approche 

 mobile-first
 flexbox
 CSS Grid
 `clamp()`
 `min()`
 `max()`

---

## ✅ SEO

Ajouter 

 meta description
 meta keywords
 author
 viewport
 charset UTF-8
 structure de headings cohérente
 balises `alt`

---

## ✅ Accessibilité

Respecter 

 contrastes suffisants
 navigation clavier
 aria-label si nécessaire
 focus visibles

---

## ✅ Commentaires obligatoires

Chaque fichier doit contenir 

 commentaires HTML
 commentaires CSS
 commentaires JS

⚠️ Tous les commentaires doivent être rédigés en français.

---

## ✅ Séparation stricte

Interdictions 

❌ Aucun CSS inline
❌ Aucun JavaScript inline

Tout doit être externalisé.

---

## ✅ Limite de taille des fichiers

Maximum 

```txt
500 lignes par fichier CSS ou JS
```

Si dépassement 

### CSS

```text
style-base.css
style-layout.css
style-theme.css
style-responsive.css
```

### JavaScript

```text
main.js
menu.js
darkmode.js
scroll.js
form.js
```

⚠️ Règle de découpage  si un fichier CSS ou JavaScript dépasse 500 lignes, tu dois le diviser en plusieurs fichiers modularisés et clairement nommés. Ne conserve pas un seul fichier surdimensionné.

---

## ✅ Icônes (TRÈS IMPORTANT)

N'utilise AUCUN emoji dans l'interface de la page HTML. Utilise exclusivement des icônes vectorielles SVG inline (`svg...svg` avec `stroke=currentColor`, `stroke-width=2`, `stroke-linecap=round`, `stroke-linejoin=round`).

Couleur uniforme obligatoire  Pour garantir une homogénéité visuelle parfaite, toutes les icônes SVG doivent avoir exactement la même couleur unie (généralement le blanc pur `#fff` ou la couleur d'accentuation `var(--accent-2)`) du premier au dernier élément de la page. N'applique aucun dégradé, aucune variation d'opacité ou de couleur différente entre les SVG.

Icônes et emojis dans le README  Ne pas utiliser d'icônes ni d'emojis dans le corps du README (titres, paragraphes, listes, badges).

---

# 🌗 Mode Light  Sunset  Dark avec son (OBLIGATOIRE)

## Principe

Le site doit disposer d'un toggle de thème à 3 positions (`Light`, `Sunset`, `Dark`) avec 

 un knob glissant entre 3 stops
 un retour audio généré dynamiquement via la Web Audio API (aucun fichier son à charger)
 une sauvegarde `localStorage`
 une détection système `prefers-color-scheme` au premier chargement
 aucune recharge de page
 des transitions fluides sur les couleurs

⚠️ Les couleurs du mode Light  Sunset  Dark doivent être assorties au sujet du projet décrit (à déterminer au moment de la génération du prompt, en cohérence avec la direction créative choisie  agence, portfolio, cabinet de conseil, etc.). Tu dois dériver 

 `--accent-1`, `--accent-2`, `--accent-3` (palette d'accentuation)
 les variables du toggle `--t1`, `--t2`, `--t3`, `--stop`, `--knob`, `--glyph`, `--rim`
 les variables `--bg`, `--surface`, `--text`, `--text-muted`, etc. pour les thèmes Light et Dark
 une vraie 3ème couleur globale pour le thème Sunset, à mi-chemin entre le sombre et le clair (ni noir profond, ni blanc pur), cohérente avec le projet

---

## ⚠️ RÈGLE CRITIQUE  le Sunset est un vrai thème, pas une variante du Dark

Le mode Sunset doit appliquer `data-theme=sunset` sur `html` (et NON `data-theme=dark`).

Cela signifie que toute la page change de couleur quand on clique sur l'icône du milieu  fond, surfaces, texte, bordures, etc. — pas seulement les variables du toggle.

Tu dois donc définir un bloc CSS complet `[data-theme=sunset]` (voir ci-dessous) qui redéfinit `--bg`, `--surface`, `--text`, `--text-muted`, ainsi que les variables du toggle.

La fonction JavaScript `setMood` doit faire la correspondance suivante 

 `mood === 'light'` → `root.dataset.theme = 'light'`
 `mood === 'dark'` → `root.dataset.theme = 'dark'`
 `mood === 'sunset'` → `root.dataset.theme = 'sunset'` (⚠️ pas `'dark'`)

---

## Structure HTML exacte attendue

```html
div class=demo
  div class=toggle role=radiogroup aria-label=Thème de couleur
    span class=toggle__knob aria-hidden=true
      span class=toggle__face
        svg class=glyph glyph--sun data-for=light viewBox=0 0 48 48
          defs
            radialGradient id=sun-core cx=40% cy=35% r=70%
              stop offset=0 stop-color=#a8ecff 
              stop offset=1 stop-color=#00d4ff 
            radialGradient
          defs
          g class=sun-rays
            g transform=rotate(0 24 24)line class=ray style=--n0 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(45 24 24)line class=ray style=--n1 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(90 24 24)line class=ray style=--n2 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(135 24 24)line class=ray style=--n3 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(180 24 24)line class=ray style=--n4 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(225 24 24)line class=ray style=--n5 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(270 24 24)line class=ray style=--n6 x1=24 y1=4 x2=24 y2=9.5 g
            g transform=rotate(315 24 24)line class=ray style=--n7 x1=24 y1=4 x2=24 y2=9.5 g
          g
          circle class=sun-core cx=24 cy=24 r=9.5 fill=url(#sun-core) 
        svg
        svg class=glyph glyph--moon data-for=dark viewBox=0 0 48 48
          defs
            linearGradient id=moon-fill x1=0 y1=0 x2=1 y2=1
              stop offset=0 stop-color=#e6ecf5 
              stop offset=1 stop-color=#6a5cff 
            linearGradient
          defs
          g transform=translate(4 7) scale(1.5)
            path class=moon-body d=M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z fill=url(#moon-fill) 
          g
          path class=star style=--d0 d=M37 4Q37 10 43 10Q37 10 37 16Q37 10 31 10Q37 10 37 4Z 
          path class=star style=--d1 d=M42 19Q42 21 44 21Q42 21 42 23Q42 21 40 21Q42 21 42 19Z 
          path class=star style=--d2 d=M31 17.5Q31 19 32.5 19Q31 19 31 20.5Q31 19 29.5 19Q31 19 31 17.5Z 
          path class=star style=--d3 d=M41 31Q41 32.5 42.5 32.5Q41 32.5 41 34Q41 32.5 39.5 32.5Q41 32.5 41 31Z 
        svg
        svg class=glyph glyph--sunset data-for=sunset viewBox=0 0 48 48
          defs
            radialGradient id=sunset-glow cx=50% cy=50% r=50%
              stop offset=0 stop-color=#00d4ff stop-opacity=0.95 
              stop offset=0.45 stop-color=#6a5cff stop-opacity=0.5 
              stop offset=1 stop-color=#0070d1 stop-opacity=0 
            radialGradient
            linearGradient id=sunset-sun x1=0 y1=0 x2=0 y2=1
              stop offset=0 stop-color=#00d4ff 
              stop offset=1 stop-color=#6a5cff 
            linearGradient
            clipPath id=sunset-skyrect x=0 y=0 width=48 height=30 clipPath
          defs
          circle class=sunset-glow cx=24 cy=30 r=21 fill=url(#sunset-glow) 
          g clip-path=url(#sunset-sky)
            circle class=sunset-sun cx=24 cy=30 r=10 fill=url(#sunset-sun) 
          g
          line class=sunset-line x1=7 y1=30 x2=41 y2=30 
          line class=sunset-ripple style=--n0 x1=14 y1=35 x2=34 y2=35 
          line class=sunset-ripple style=--n1 x1=19 y1=39.5 x2=29 y2=39.5 
        svg
      span
    span
    button type=button class=toggle__stop role=radio aria-checked=false tabindex=-1 data-mood=light aria-label=Thème clair
      svg viewBox=0 0 24 24 aria-hidden=truecircle cx=12 cy=12 r=4 path d=M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8 svg
    button
    button type=button class=toggle__stop role=radio aria-checked=false tabindex=-1 data-mood=sunset aria-label=Thème sunset
      svg viewBox=0 0 24 24 aria-hidden=truepath d=M7 17a5 5 0 0 1 10 0 path d=M2.5 17h19M5.5 20.5h13M12 5.5V8M5.3 9.8l1.6 1.6M18.7 9.8l-1.6 1.6 svg
    button
    button type=button class=toggle__stop role=radio aria-checked=false tabindex=-1 data-mood=dark aria-label=Thème sombre
      svg viewBox=0 0 24 24 aria-hidden=truepath d=M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z svg
    button
  div
  button type=button class=sound aria-pressed=true
    svg viewBox=0 0 24 24 aria-hidden=true
      path d=M4 9.5h3.5L12 5.5v13l-4.5-4H4z 
      path class=sound__wave d=M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11 
      path class=sound__off d=M16 9.5l5 5M21 9.5l-5 5 
    svg
    span class=sound__labelSon activéspan
  button
div
```

---

## Variables CSS des 3 thèmes (à dériver du sujet du projet)

Tu dois déclarer trois blocs distincts dans le CSS  `[data-theme=dark]`, `[data-theme=light]` et `[data-theme=sunset]`.

Chaque bloc doit redéfinir à la fois les variables globales du site (`--bg`, `--surface`, `--text`, `--text-muted`) et les variables spécifiques au toggle (`--t1`, `--t2`, `--t3`, `--stop`, `--knob`, `--glyph`, `--rim`).

Exemple de structure (à adapter aux couleurs du projet) 

```css
 THÈME DARK (par défaut) 
[data-theme=dark] {
  --bg #070b14;
  --surface #101728;
  --text #e6ecf5;
  --text-muted #93a3c4;

  --t1 #101728;
  --t2 #162040;
  --t3 #1a2c55;
  --stop #93a3c4;
  --knob #070b14;
  --glyph #00d4ff;
  --rim rgba(120, 150, 220, 0.28);
}

 THÈME LIGHT 
[data-theme=light] {
  --bg #f3f6fc;
  --surface #ffffff;
  --text #16202f;
  --text-muted #4c5f7d;

  --t1 #e8eef9;
  --t2 #d5e2f5;
  --t3 #b8cdec;
  --stop #4c5f7d;
  --knob #ffffff;
  --glyph #0070d1;
  --rim rgba(10, 60, 130, 0.28);
}

 THÈME SUNSET (3ème couleur intermédiaire) 
[data-theme=sunset] {
  --bg #1a1530;           Fond intermédiaire (ni noir, ni blanc) 
  --surface #241c3d;      Surfaces légèrement plus claires 
  --text #f0e8ff;         Texte clair pour contraster 
  --text-muted #b0a0d0;

  --t1 #0b1120;
  --t2 #1a2450;
  --t3 #2d3a78;
  --stop #e6ecf5;
  --knob #070b14;
  --glyph #6a5cff;
  --rim rgba(106, 92, 255, 0.4);
}
```

Dans `root` 

```css
--heavy cubic-bezier(0.65, 0, 0.35, 1);
--settle cubic-bezier(0.16, 1, 0.3, 1);
--t-toggle 700ms;
--w 232px;
--h 88px;
--pad 8px;
--knob-size calc(var(--h) - var(--pad)  2);
--travel calc((var(--w) - var(--pad)  2 - var(--knob-size))  2);
```

---

## CSS du `body` (transition fluide entre les thèmes)

Le `body` doit utiliser les variables pour que le changement de thème soit visible et fluide 

```css
body {
  margin 0;
  display grid;
  place-items center;
  background var(--bg);
  color var(--text);
  font-family 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
  transition background 700ms cubic-bezier(0.65, 0, 0.35, 1),
              color 700ms cubic-bezier(0.65, 0, 0.35, 1);
}
```

---

## CSS clé du toggle

 `.toggle`  `position relative; display grid; grid-template-columns repeat(3, minmax(0, 1fr)); align-items center; width var(--w); height var(--h); padding var(--pad); border-radius 999px; background linear-gradient(120deg, var(--t1) 0%, var(--t2) 55%, var(--t3) 100%); box-shadow inset 0 0 0 1px var(--rim); --i 1;`
 `.toggle__stop`  `position relative; z-index 1; display grid; place-items center; height var(--knob-size); padding 0; border 0; border-radius 50%; background none; color var(--stop); opacity 0.75; cursor pointer; transition opacity 300ms ease;`
 `.toggle__stop[aria-checked=true]`  `opacity 0;`
 `.toggle__stopfocus-visible`  `opacity 1; outline 2px solid var(--glyph); outline-offset 2px;`
 `.toggle__stop svg`  `width 22px; height 22px; fill none; stroke currentColor; stroke-width 1.6; stroke-linecap round; stroke-linejoin round; transition transform 600ms var(--settle);`
 `.toggle__knob`  `position absolute; z-index 2; top var(--pad); left var(--pad); width var(--knob-size); height var(--knob-size); pointer-events none; transform translateX(calc(var(--i)  var(--travel))); transition transform 640ms var(--heavy);`
 `.toggle__face`  `position absolute; inset 0; display grid; place-items center; border-radius 50%; background var(--knob); color var(--glyph); box-shadow 0 6px 18px rgba(0,0,0,0.35), inset 0 0 0 1px var(--rim);`
 `.glyph`  `position absolute; width 48px; height 48px; overflow visible; opacity 0; transform rotate(-70deg) scale(0.5); transition opacity 360ms ease, transform 760ms var(--settle);`
 Visibilité conditionnelle  `[data-mood=light] .glyph--sun`, `[data-mood=dark] .glyph--moon`, `[data-mood=sunset] .glyph--sunset` → `opacity 1; transform rotate(0deg) scale(1); transition-delay 160ms;`

---

## Animations du knob

 `.ray`  `stroke var(--glyph); stroke-width 2.4; stroke-linecap round; transform-origin center bottom;`
 `.sun-rays`  `transform-origin 24px 24px; transform-box view-box;`
 En `[data-mood=light]`  `ray-in` sur chaque rayon (délai progressif `calc(260ms + var(--n)  55ms)`), `spin 26s linear 900ms infinite` sur `.sun-rays`, `core-in` sur `.sun-core`.
 En `[data-mood=dark]`  `star-in` + `twinkle` sur chaque `.star`, `moon-in` sur `.moon-body`.
 En `[data-mood=sunset]`  `glow-in` + `breathe` sur `.sunset-glow`, `sink` sur `.sunset-sun`, `ripple-in` + `shimmer` sur `.sunset-ripple`.

Keyframes (à inclure intégralement) 

```css
@keyframes spin      { to { transform rotate(360deg); } }
@keyframes ray-in    { from { transform scaleY(0); opacity 0; } }
@keyframes core-in   { from { transform scale(0.6); } }
@keyframes moon-in   { from { transform rotate(-35deg) scale(0.7); } }
@keyframes star-in   { from { opacity 0; transform scale(0) rotate(-45deg); } to { opacity 1; transform scale(1) rotate(0deg); } }
@keyframes twinkle   { 0%, 100% { opacity 1; transform scale(1); } 50% { opacity 0.35; transform scale(0.7); } }
@keyframes glow-in   { from { opacity 0; transform scale(0.4); } to { opacity 1; transform scale(1); } }
@keyframes breathe   { 0%, 100% { opacity 1; transform scale(1); } 50% { opacity 0.7; transform scale(1.12); } }
@keyframes sink      { from { transform translateY(-9px); } }
@keyframes ripple-in { from { transform scaleX(0); opacity 0; } }
@keyframes shimmer   { 0%, 100% { opacity 0.75; } 50% { opacity 0.35; } }
```

---

## Bouton son

 `.sound`  `display inline-flex; align-items center; gap 8px; min-height 44px; padding 0 14px; border 0; border-radius 999px; background none; color var(--stop); opacity 0.8; font 500 13px1 Inter, -apple-system, Segoe UI, Roboto, Arial, sans-serif; cursor pointer; transition opacity 300ms ease;`
 `.soundhover`  `opacity 1;`
 `.sound svg`  `width 18px; height 18px; fill none; stroke currentColor; stroke-width 1.6; stroke-linecap round; stroke-linejoin round;`
 `.sound__off { display none; }`
 `.sound[aria-pressed=false] .sound__wave { display none; }`
 `.sound[aria-pressed=false] .sound__off { display inline; }`

---

## JavaScript — sélection sonore par thème

À placer dans le fichier JS dédié (ex  `darkmode.js`). Choix des sons (à adapter au projet) 

```js
var SOUND_CHOICE = {
  light 'chime',
  sunset 'hum',
  dark 'deepbell',
  slide 'none'
};
```

---

## JavaScript — moteur audio (Web Audio API)

Le script doit impérativement inclure 

 Un helper `audio()` qui crée un `AudioContext` uniquement au premier tap (contrainte navigateurs), avec un `master` gain à `0.55`.
 Une fonction `unlock()` déclenchée sur `['pointerdown', 'touchend', 'keydown']` (capture passive) qui 
  1. Met `navigator.audioSession.type = 'playback'` si disponible (iOS).
  2. Sinon, joue une boucle WAV silencieuse (data-URL `audiowav` de 800 échantillons à 128) en `volume 0.01` pour forcer le mode playback iOS.
  3. Démarre un `BufferSource` d'1 échantillon silencieux pour réveiller le moteur.
 Pausereprise du `silentLoop` sur `visibilitychange` (`document.hidden`).
 Un helper `tone(freq, at, length, opts)` (oscillateur + gain enveloppé, `exponentialRampToValueAtTime`).
 Un helper `bell(freq, at, length, level)` (4 partiels `[1, 2.01, 3.02, 4.17]`).
 Un helper `noise(at, length, from, to, level)` (buffer random + `BiquadFilter bandpass`).
 Un helper `warmFilter(open, length)` (lowpass 350→open→500 Hz).
 Un helper `tick(at, freq)` (`triangle`, 60 ms).
 L'objet `SOUND_LIBRARY` complet avec les groupes `light` (chime, bell, musicbox, tick), `sunset` (swell, hum, windchime, tick), `dark` (pings, deepbell, twinkle, tick), `slide` (whoosh, tick, none).
 L'exposition `window.themeSounds = { library, choice, play }` pour permettre l'audition.

---

## JavaScript — logique du toggle

 Lectureécriture `localStorage` avec clé `lucy-theme` pour le mood et `lucy-theme-sound` pour le son.
 `setMood(mood, animate)`  met à jour `root.dataset.mood`, `toggle.style.setProperty('--i', i)`, `aria-checked` sur les stops, sauvegarde, joue le son (`play(mood, Math.abs(i - from))`), et applique l'effet de squash du knob via `face.animate([...])` (scale 1 → scale(stretch, 2-stretch) → scale(0.96, 1.04) → scale 1, durée 680 ms, `ease-in-out`) uniquement si `!reduced.matches`.
 ⚠️ Synchronisation `data-mood` ↔ `data-theme` (CRITIQUE)  dans `setMood`, tu dois impérativement écrire 

```js
if (mood === 'light') {
  root.dataset.theme = 'light';
} else if (mood === 'dark') {
  root.dataset.theme = 'dark';
} else if (mood === 'sunset') {
  root.dataset.theme = 'sunset';    ⚠️ PAS 'dark' !
}
```

 Navigation clavier `ArrowLeftRightUpDownHomeEnd` sur le `radiogroup` (cycle modulo, focus sur le stop actif).
 Au chargement  lire le mood sauvegardé, sinon `matchMedia('(prefers-color-scheme light)')` → `light` sinon `dark`. Ajouter la classe `.is-instant` pour supprimer les transitions au premier rendu, puis la retirer via double `requestAnimationFrame`.

---

## Accessibilité et reduced-motion

 `@media (prefers-reduced-motion reduce)`  neutraliser `transition` et `animation` sur `root `, rendre `.star` et `.sunset-glow` visibles (`opacity 1`).
 Le `role=radiogroup` + `role=radio` + `aria-checked` + `aria-label` doit être strictement respecté.

---

# ⬆️ Bouton Retour en haut — Flèche animée 3 chevrons (OBLIGATOIRE)

## Principe

Le bouton flottant en bas-droite affiche trois chevrons en cascade qui pointent vers le haut. L'animation consiste en une translation verticale fluide (les chevrons montent), accompagnée d'un effet d'opacité (apparitiondisparition). Le bouton apparaît après `300px` de scroll et déclenche une remontée douce.

## Structure HTML exacte

```html
button type=button class=back-to-top id=backToTop aria-label=Retour en haut
  span class=box
    spanspan
    spanspan
    spanspan
  span
button
```

## CSS — Bouton conteneur

Le bouton doit être stylisé ainsi (à placer dans votre fichier CSS) 

```css
.back-to-top {
  position fixed;
  right 24px;
  bottom 24px;
  width 56px;
  height 56px;
  border-radius 50%;
  background var(--surface-solid);
  border 1px solid var(--border-strong);
  box-shadow var(--shadow), var(--glow);
  display grid;
  place-items center;
  cursor pointer;
  z-index 80;
  opacity 0;
  transform translateY(16px) scale(0.9);
  pointer-events none;
  transition opacity var(--transition), transform var(--transition), background var(--transition), border-color var(--transition);
}

.back-to-top.visible {
  opacity 1;
  transform translateY(0) scale(1);
  pointer-events auto;
}

.back-to-tophover {
  background var(--accent-grad);
  border-color transparent;
}

.back-to-topfocus-visible {
  outline 2px solid var(--accent-2);
  outline-offset 3px;
}

.back-to-topactive {
  transform translateY(0) scale(0.94);
}
```

## CSS — Flèche 3 chevrons (orientation HAUT)

La flèche est composée de 3 `span` à l'intérieur de `.box`. Chaque chevron est dessiné avec `border-top` et `border-left`, puis pivoté de `+45deg` pour que l'angle pointe vers le haut. L'ombre est projetée vers le haut-gauche (`-4px -4px`).

⚠️ Couleur des chevrons  utilise exclusivement `var(--accent-2)`. N'utilise ni orange ni cyan fixes provenant de `Scroll UP DOWN.html`. La couleur doit suivre le thème actif.

```css
 Conteneur centré dans le bouton 
.back-to-top .box {
  position relative;
  display block;
  width 40px;
  height 40px;
}

 Chevrons 
.back-to-top .box span {
  display block;
  width 40px;
  height 40px;
  border-top 2px solid var(--accent-2);     Couleur de la flèche 
  border-left 2px solid var(--accent-2);
  box-shadow -4px -4px 4px -1px #fff;       Ombre vers le haut-gauche 
  transform rotate(45deg);                   Orientation vers le haut 
  margin -20px;                              Superposition des chevrons 
  animation animate 2s infinite;
}

 Cascade des délais pour l'effet de vague 
.back-to-top .box spannth-child(1) { animation-delay -0.2s; }
.back-to-top .box spannth-child(2) { animation-delay -0.4s; }
.back-to-top .box spannth-child(3) { animation-delay -0.6s; }

 Changement de couleur au survol du bouton 
.back-to-tophover .box span {
  border-color #fff;
}
```

## Keyframes `animate` (mouvement vers le haut)

L'animation fait monter les chevrons (de `+20px` vers `-20px`) tout en gérant l'opacité.

```css
@keyframes animate {
  0% {
    opacity 0;
    transform rotate(45deg) translate(20px, 20px);
  }
  50% {
    opacity 1;
  }
  100% {
    opacity 0;
    transform rotate(45deg) translate(-20px, -20px);
  }
}
```

 Explication  La rotation de `45deg` est conservée dans les keyframes pour ne pas casser l'orientation du chevron. Le `translate(20px, 20px)` correspond à la position de départ (en bas), et `translate(-20px, -20px)` à la position d'arrivée (en haut). L'œil perçoit donc une flèche qui monte en s'effaçant.

## JavaScript

 Écouteur `scroll` (passif)  ajouterretirer la classe `.visible` au-delà de `300px` (`window.scrollY  300`).
 Clic  `window.scrollTo({ top 0, behavior 'smooth' })`.
 Au chargement  appeler la fonction une fois pour gérer le cas où la page démarre déjà scrollée.

---

# 🌐 Switch de langue FR  EN (OBLIGATOIRE)

## Principe

Le site doit disposer d'un switch pilule à deux boutons  FR  EN uniquement. Il contrôle la traduction dynamique en JavaScript, sans rechargement de page.

⚠️ Langues supportées  uniquement le français (`fr`) et l'anglais (`en`). Ne génère aucun bouton, traduction, variable ou logique pour ES, DE, IT, PT ou toute autre langue.

La langue par défaut au premier chargement est le français (`fr`), sauf si l'utilisateur indique explicitement une autre préférence.

L'emplacement du switch doit être dans le header, à droite ou à gauche du toggle de thème selon la cohérence visuelle du projet.

## Structure HTML exacte

```html
div class=lang-switch role=group aria-label=Langue  Language
  button class=lang-btn is-active data-lang=fr aria-label=Français aria-current=trueFRbutton
  button class=lang-btn data-lang=en aria-label=EnglishENbutton
div
```

## CSS clé à reproduire

 `.lang-switch`  `display inline-flex; align-items center; padding 2px; gap 2px; background var(--surface-2); border 1px solid var(--border-strong); border-radius 999px;`
 `.lang-btn`  `display inline-flex; align-items center; justify-content center; min-width 34px; padding 5px 10px; border 0; border-radius 999px; font-family var(--font-body); font-size 11.5px; font-weight 800; letter-spacing 0.06em; color var(--text-muted); background transparent; cursor pointer; transition background, color, box-shadow; user-select none;`
 `.lang-btnhover`  `color var(--text); background var(--surface);`
 `.lang-btn.is-active`  `background var(--accent-grad); color #fff; box-shadow var(--glow); cursor default; pointer-events none;`
 `.lang-btnfocus-visible`  `outline 2px solid var(--accent-2); outline-offset 2px;`
 Mobile (`@media (max-width 640px)`)  `.lang-btn { padding 4px 8px; min-width 30px; font-size 11px; }`

## JavaScript — logique de traduction

 Objet JavaScript contenant toutes les chaînes indexées par clé et par langue, avec uniquement `fr` et `en` 

```js
var I18N = {
  fr {
    nav_home Accueil,
    nav_services Services,
    nav_contact Contact,
    hero_title Bienvenue sur notre site
     ... 
  },
  en {
    nav_home Home,
    nav_services Services,
    nav_contact Contact,
    hero_title Welcome to our site
     ... 
  }
};
```

 Les balises HTML portent un attribut `data-i18n=cle_traduction` (ex  `h1 data-i18n=hero_titleBienvenueh1`).
 Au clic sur un bouton `.lang-btn` 
  1. Lire `data-lang` du bouton.
  2. Mettre à jour `document.documentElement.lang` (`fr` ou `en`).
  3. Parcourir tous les `[data-i18n]` et remplacer `textContent` par la valeur correspondante.
  4. Mettre à jour `aria-current=true` sur le bouton actif et retirer sur l'autre.
  5. Sauvegarder dans `localStorage` sous la clé `site-lang`.
 Au chargement  lire `localStorage` (`site-lang`), sinon utiliser `navigator.language` (2 premières lettres) si la langue est supportée, sinon utiliser `fr`.

---

# 🚀 Scripts de lancement Windows 11 (.bat) — OBLIGATOIRE

## Principe

Le projet doit pouvoir être lancé facilement sous Windows 11 via le terminal CMD, en mode DEV et en mode PROD. Tu dois générer deux fichiers `.bat` à la racine du projet 

 `start-dev.bat`  menu interactif pour lancer le serveur de développement sur le port 4007.
 `start-prod.bat`  menu interactif pour lancer le build de production puis le serveur de prévisualisation sur le port 4008.

## Ports obligatoires

 Mode  Port 
 ---  --- 
 Développement (DEV)  4007 
 Production (PROD)  4008 

Dans `start-dev.bat`, la commande doit être 

```bat
call npm run dev -- --port 4007
```

Dans `start-prod.bat`, la commande doit être 

```bat
call npm run preview -- --port 4008
```

## ⚠️ Pièges d'écriture des fichiers `.bat` (À RESPECTER SCRUPULEUSEMENT)

L'écriture d'un fichier `.bat` pour Windows 11 via CMD comporte plusieurs pièges. Tu dois impérativement 

1. Encodage  Le fichier doit être en UTF-8 sans BOM ou en ANSI (Windows-1252). Évite les emojis et les caractères accentués dans les `echo` pour prévenir tout problème d'affichage.
2. Échappement des caractères spéciaux  Dans les `echo`, échappe `&`, ``, ``, ``, `^` avec `^` (ex  `echo Appuyez sur ^Ctrl^+C pour quitter`).
3. Variables  Utilise `set VAR=valeur` (avec guillemets) pour éviter les espaces parasites.
4. Chemins  Utilise `cd d %~dp0` en début de script pour garantir que le répertoire de travail est celui du fichier `.bat`, quel que soit l'endroit d'où il est lancé.
5. Vérification de Node.js  Vérifie la présence de `node` et `npm` via `where node nul 2nul` et `where npm nul 2nul`, et affiche un message clair + `pause` si absent.
6. Vérification de `package.json`  Vérifie l'existence de `package.json` via `if not exist package.json (...)`.
7. Vérification des `node_modules`  Si `node_modules` n'existe pas, propose (ou lance automatiquement) `npm install` avant de démarrer.
8. Pause en cas d'erreur  Termine chaque bloc d'erreur par `pause` pour que la fenêtre CMD ne se ferme pas instantanément.
9. Pas de `@echo off` sans raison  Utilise `@echo off` en première ligne pour masquer les commandes, mais garde `echo.` pour les sauts de ligne.
10. Compatibilité CMD  N'utilise pas de syntaxe PowerShell ou Bash. Reste en CMD pur (ex  `if`, `goto`, `call`, `set`).
11. Titre de fenêtre  Utilise `title NomDuProjet - Mode DEV` (ou PROD) pour identifier la fenêtre.

## Structure obligatoire du menu interactif

Chaque fichier `.bat` doit proposer un menu à 3 choix au lancement 

1. Démarrer le serveur (port 4007)  lance `npm run dev -- --port 4007` (DEV).
2. Tester pour debug  lance un test de vérification (ex  `npm run test` si disponible, sinon un `echo` indiquant qu'aucun test n'est configuré, puis `pause`).
3. Fermer  Sortir  quitte proprement le script (`exit b 0`).

Le menu doit boucler (revenir à l'affichage après chaque action) tant que l'utilisateur ne choisit pas Fermer  Sortir.

## Modèle de `start-dev.bat`

```bat
@echo off
title NomDuProjet - Mode DEV
cd d %~dp0
setlocal enabledelayedexpansion

REM ============================================
REM Verification des prerequis
REM ============================================
where node nul 2nul
if errorlevel 1 (
  echo [ERREUR] Node.js n'est pas installe ou n'est pas dans le PATH.
  echo Installez Node.js depuis [httpsnodejs.org](httpsnodejs.org)
  pause
  exit b 1
)

where npm nul 2nul
if errorlevel 1 (
  echo [ERREUR] npm n'est pas disponible.
  pause
  exit b 1
)

if not exist package.json (
  echo [ERREUR] package.json introuvable dans le repertoire courant.
  pause
  exit b 1
)

REM ============================================
REM Verification des dependances (node_modules)
REM ============================================
if not exist node_modules (
  echo.
  echo [INFO] Les dependances sont absentes. Installation en cours...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] Echec de npm install.
    pause
    exit b 1
  )
  echo [INFO] Dependances installees avec succes.
)

REM ============================================
REM Menu interactif
REM ============================================
menu
cls
echo.
echo ============================================
echo    NomDuProjet - Mode DEV
echo ============================================
echo.
echo   1. Demarrer le serveur DEV (port 4007)
echo   2. Test pour debug
echo   3. Fermer  Sortir
echo.
set p choix=Choisissez une option (1-3)  

if %choix%==1 goto demarrer
if %choix%==2 goto debug
if %choix%==3 goto sortir

echo.
echo [ERREUR] Choix invalide. Veuillez entrer 1, 2 ou 3.
pause
goto menu

demarrer
cls
echo.
echo [INFO] Lancement du serveur DEV sur le port 4007...
echo.
call npm run dev -- --port 4007
echo.
echo [INFO] Serveur arrete.
pause
goto menu

debug
cls
echo.
echo [INFO] Lancement des tests de debug...
echo.
if exist package.json (
  findstr Ctest package.json nul
  if !errorlevel!==0 (
    call npm run test
  ) else (
    echo [INFO] Aucun script test configure dans package.json.
    echo [INFO] Verifiez votre configuration manuellement.
  )
) else (
  echo [ERREUR] package.json introuvable.
)
echo.
pause
goto menu

sortir
echo.
echo [INFO] Fermeture du script. A bientot !
exit b 0
```

## Modèle de `start-prod.bat`

```bat
@echo off
title NomDuProjet - Mode PROD
cd d %~dp0
setlocal enabledelayedexpansion

REM ============================================
REM Verification des prerequis
REM ============================================
where node nul 2nul
if errorlevel 1 (
  echo [ERREUR] Node.js n'est pas installe ou n'est pas dans le PATH.
  echo Installez Node.js depuis [httpsnodejs.org](httpsnodejs.org)
  pause
  exit b 1
)

where npm nul 2nul
if errorlevel 1 (
  echo [ERREUR] npm n'est pas disponible.
  pause
  exit b 1
)

if not exist package.json (
  echo [ERREUR] package.json introuvable dans le repertoire courant.
  pause
  exit b 1
)

REM ============================================
REM Verification des dependances (node_modules)
REM ============================================
if not exist node_modules (
  echo.
  echo [INFO] Les dependances sont absentes. Installation en cours...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] Echec de npm install.
    pause
    exit b 1
  )
  echo [INFO] Dependances installees avec succes.
)

REM ============================================
REM Menu interactif
REM ============================================
menu
cls
echo.
echo ============================================
echo    NomDuProjet - Mode PROD
echo ============================================
echo.
echo   1. Demarrer le serveur PROD (port 4008)
echo   2. Test pour debug
echo   3. Fermer  Sortir
echo.
set p choix=Choisissez une option (1-3)  

if %choix%==1 goto demarrer
if %choix%==2 goto debug
if %choix%==3 goto sortir

echo.
echo [ERREUR] Choix invalide. Veuillez entrer 1, 2 ou 3.
pause
goto menu

demarrer
cls
echo.
echo [INFO] Build de production en cours...
call npm run build
if errorlevel 1 (
  echo [ERREUR] Echec du build de production.
  pause
  goto menu
)
echo.
echo [INFO] Lancement du serveur PROD sur le port 4008...
echo.
call npm run preview -- --port 4008
echo.
echo [INFO] Serveur arrete.
pause
goto menu

debug
cls
echo.
echo [INFO] Lancement des tests de debug...
echo.
if exist package.json (
  findstr Ctest package.json nul
  if !errorlevel!==0 (
    call npm run test
  ) else (
    echo [INFO] Aucun script test configure dans package.json.
    echo [INFO] Verifiez votre configuration manuellement.
  )
) else (
  echo [ERREUR] package.json introuvable.
)
echo.
pause
goto menu

sortir
echo.
echo [INFO] Fermeture du script. A bientot !
exit b 0
```

---

# 🌐 Contenu du site

## Sections obligatoires

Créer un site moderne  agence créative, portfolio premium ou cabinet de conseil moderne. Choisir UNE direction cohérente.

Le site doit contenir au minimum 

 Header avec navigation responsive et burger menu animé
 Hero section avec titre, sous-titre, CTA et illustration ou placeholder
 Section À propos avec image placeholder SVG
 Section Services  Compétences avec 3 cartes minimum
 Section Contact avec formulaire  nom, email, message
 Footer complet

## Navigation responsive

Le menu mobile doit utiliser un burger menu animé avec un effet d'ouverturefermeture et une transition fluide.

---

# 🎨 Effets visuels obligatoires

## Border-radius

Appliquer généreusement 

```css
border-radius 12px;
border-radius 20px;
border-radius 50%;
```

## Hover Effects

Ajouter sur les boutons, cartes, menus, inputs, burger menu, modales et bouton de fermeture 

```css
transform scale(1.02);
transition 0.3s ease;
box-shadow ...;
```

---

# 📱 Responsive Breakpoints

```css
 Mobile 
@media (max-width 767px) { ... }

 Tablette 
@media (min-width 768px) and (max-width 1023px) { ... }

 Desktop 
@media (min-width 1024px) and (max-width 1439px) { ... }

 2K 
@media (min-width 1440px) and (max-width 2559px) { ... }

 4K 
@media (min-width 2560px) { ... }
```

---

# ⚙️ Qualité professionnelle

Le code doit être 

 propre
 indenté
 optimisé
 cohérent
 maintenable
 sans `console.log` inutile

Optimisations 

 lazy loading si nécessaire
 images légères
 animations fluides

---

# 📘 README.md (documentation complète)

Créer une documentation complète et technique du projet.

## Contenu obligatoire

 Structure du projet (arborescence commentée)
 Personnalisation (variables CSS, polices, couleurs)
 Mode Light  Sunset  Dark (avec son Web Audio API)
 Switch de langue (FREN uniquement)
 Scripts de lancement Windows (`.bat`) avec ports 4007 (DEV) et 4008 (PROD)
 Responsive (breakpoints)
 SEO (balises, manifest)
 Installation (npm, prérequis)
 Crédits et licence

## Règles de rédaction du README.md

 Icônes et emojis  Ne pas utiliser d'icônes ni d'emojis dans le corps du README (titres, paragraphes, listes, badges). La seule exception autorisée est l'emoji 💖 dans le footer obligatoire.
 Badges  Utiliser impérativement le style `plastic` et des couleurs via Shields.io. Format  `![Badge](httpsimg.shields.iobadgeLABEL-MESSAGE-COLORstyle=plastic&logo=LOGO)`. Le paramètre `style=plastic` doit être présent sur chaque badge.
 Liens en gras  Tous les liens textuels dans le README.md doivent être en gras (syntaxe `[Texte](URL)`).
 Footer obligatoire  Terminer le README par la mention exacte suivante (HTML inline pour doubler la taille de l'emoji et mettre le nom en gras avec lien)  `Fait avec span style=font-size 2em;💖span et passion By [LvSs7](httpsgithub.comSeptieme7)`.

---

# 📗 README_LIGHT.md (README pour GitHub)

Créer un deuxième README allégé, destiné uniquement à la page GitHub du projet. Ce fichier ne doit PAS contenir la structure des fichiers, ni les détails techniques d'installation, ni les scripts `.bat`.

## Contenu obligatoire

 Titre du projet
 Courte description du projet (1-2 phrases)
 Ce que fait le projet en détail 
   Fonctionnalités principales (thème 3 positions avec son, switch de langue FREN, bouton retour en haut, etc.)
   Public ciblé et cas d'usage
   Points forts (accessibilité, SEO, responsive, PWA)
 Lien vers la démo en ligne (GitHub Pages) si applicable
 Lien vers le README complet (`README.md`) pour les détails techniques
 Crédits

## Règles de rédaction du README_LIGHT.md

 Mêmes règles que le README.md  pas d'emojisicônes dans le corps, badges `style=plastic`, liens en gras.
 ⚠️ ATTENTION  NE PAS afficherécrire le footer obligatoire (la mention avec le 💖 et le lien vers LvSs7) dans ce fichier README_LIGHT.md. Ce footer est réservé au README complet.
 Ton  plus commercial et orienté utilisateur final, sans jargon technique excessif.
 Longueur  concis (max ~50 lignes).

---

# 📌 Résumé des correctifs appliqués

1. Découpage des fichiers  si un fichier CSS ou JS dépasse 500 lignes, le diviser en plusieurs fichiers modularisés.
2. Couleur des chevrons  `var(--accent-2)` uniquement, pas d'orange ou de cyan fixes.
3. Étoile de la lune `--d0`  utiliser la version agrandie fournie.
4. Langues  FREN uniquement, sans extensibilité vers d'autres langues.
5. Ports  4007 pour le mode DEV et 4008 pour le mode PROD.
/**
 * =============================================
 * CODEWEBSEPT - Module Navigation, Burger Menu & Traduction FR / EN
 * Auteur : Ben Astier - By Seven
 * Description : Gestion du menu hamburger mobile, du mode plein écran
 * et du switch de langue FR / EN uniquement (langue par défaut : fr).
 * =============================================
 */

/* =============================================
   OBJET I18N - UNIQUEMENT LES CLÉS FR ET EN
   ============================================= */
var I18N = {
  fr: {
    nav_contact: 'Contact',
    nav_skills: 'Compétences',
    nav_services: 'Services',
    nav_hobby: 'Hobby',
    nav_creations: 'Créations',
    hero_subtitle: 'Concepteur-Développeur Web/Mobile',
    hero_description: 'Maintenances, réparations et créations de codes',
    contact_title: 'Contact',
    contact_email_label: 'Email',
    contact_whatsapp_label: 'WhatsApp',
    skills_title: 'Compétences',
    skill_android_title: 'Android',
    skill_android_desc: 'Root, réparations hardware, débloquages BootLoader, RAZ, Updates applications, ByPass...',
    skill_windows_title: 'Windows',
    skill_windows_desc: 'Maintenances, réparations, updates hardware, installations logiciels et matériels, Améliorations du système, ventes de licences, sur Ordinateurs portables et Fixes, Devis pour achats.',
    skill_mac_title: 'Macintosh',
    skill_mac_desc: 'Installation de l\'OS "système d\'exploitation" (selon matériels).',
    skill_linux_title: 'Linux',
    skill_linux_desc: 'Installations de l\'OS "système d\'exploitation" quasi toutes les versions dont KaliLinux (selon matériels).',
    skill_lan_title: 'LAN & WLAN',
    skill_lan_desc: 'Réglages routers/modems, Monitoring, N.A.S, installation matériels switch "multiplicateurs de port Ethernet" et câblages, baies de brassages, config sur certains servers.',
    skill_ftth_title: 'FTTH - Fibre Optique',
    skill_ftth_desc: 'Pose PTO, Tirage de ligne, Optimisation de l\'atténuation du signal "vitesse".',
    services_title: 'Services',
    service_web: 'Développement Web & Mobile',
    service_pc: 'Maintenance & Réparation PC',
    service_phone: 'Réparation Smartphones',
    service_net: 'Configuration Réseaux',
    service_fiber: 'Installation Fibre Optique',
    service_sec: 'Sécurité Informatique',
    hobby_title: 'Hobby Personnel',
    hobby_disclaimer: '* Tout en restant dans les clous légaux bien sûr...',
    hobby_arcade_title: 'Bornes d\'Arcade',
    hobby_arcade_desc: 'Créations de bornes d\'arcades, leurs FrontEnds et émulateurs de jeux rétro "Batocera, EmulationStation, RetroArch, Recalbox, LaunchBox/BigBox, Pegasus..." Mame, ScummVM, PS3, Wii, Switch, Ps3, Xbox et 360 etc...',
    hobby_console_title: 'Exploits Consoles',
    hobby_console_desc: 'Hacks "Exploits" sur consoles Ps2, Ps3, Ps4, Ps5 "selon version", créations de servers PSN Local ou distants pour logiciels, jeux et homebrews.',
    hobby_net_title: 'Monitoring Réseaux',
    hobby_net_desc: 'Monitoring réseaux LAN, WLAN "Hacks"... quelques créations de sites WEB.',
    hobby_drone_title: 'Drones',
    hobby_drone_desc: 'Je fabrique aussi des drones en récupérant des pièces à droite et à gauche.',
    hobby_elec_title: 'Électronique',
    hobby_elec_desc: 'Conceptions électrotechniques et électroniques sur Raspberry "Arduino", en ce moment sur le flipper zero "amplification du signal et nombreuses autres utilités grâce au composant Arduino...j\'adore les Tesla".',
    hobby_crypto_title: 'Crypto & Exploration',
    hobby_crypto_desc: 'Je touches aussi un peu à l\'environnement de la cryptomonnaie "légèrement sans plus" création de Wallet, échanges, achats et pertes aussi ça va avec... Le Deep est mon espace de jeu surtout le côté Dark où se trouve les vraies réponses... "Tor et newsgroups"... voilà voilà... vous en savez un peu plus sur ma personne maintenant.',
    creations_title: 'Mes Créations',
    creations_intro: 'Découvrez quelques-uns de mes projets personnels et démos techniques.',
    crea_deeppass_desc: 'Gestionnaire de mots de passe sécurisé',
    crea_shizuku_desc: 'Enregistrement d\'appels via Shizuku',
    crea_intermec_desc: 'Guide de configuration scanner Intermec SG20T',
    crea_supabase_desc: 'Guide de sauvegarde et restauration Supabase',
    crea_icarsoft_desc: 'Guide complet de diagnostic auto iCarsoft',
    crea_ps3dev_desc: 'Documentation et guide développement PS3',
    crea_ps2classics_desc: 'Guide de conversion et lancement PS2 Classics sur PS3',
    crea_ps3aides_desc: 'Portail d\'aides, tutoriels et ressources PS3',
    crea_xlink_desc: 'Serveurs privés PS3 et configuration XLink Kai',
    crea_devis_desc: 'Générateur professionnel de devis et facturation',
    crea_cleanv2_desc: 'Outil avancé de nettoyage et gestion de fichiers',
    crea_conso_desc: 'Gestionnaire interactif de consommations au comptoir',
    crea_kb_desc: 'Clavier virtuel français interactif',
    crea_bg_desc: 'Éditeur d\'arrière-plans dynamiques',
    crea_buzz_desc: 'Jeu de réflexion buzz',
    crea_java2_desc: 'Expérimentations avancées Java',
    crea_payday_desc: 'Calculateur de paie et budget',
    crea_pass_desc: 'Générateur et vérificateur de mots de passe',
    crea_sound_desc: 'Table de mixage sonore interactive',
    crea_dice_desc: 'Simulateur de dés avec animations 3D',
    crea_matrix_desc: 'Effet visuel Matrix avec particules',
    crea_blackjack_desc: 'Jeu de BlackJack avec interface cyberpunk',
    crea_clock_desc: 'Horloge numérique avec effets visuels',
    footer_pricing: 'Pour une prestation, n\'hésitez pas à me contacter directement par email ou WhatsApp.',
    footer_rights: 'Tous droits réservés'
  },
  en: {
    nav_contact: 'Contact',
    nav_skills: 'Skills',
    nav_services: 'Services',
    nav_hobby: 'Hobby',
    nav_creations: 'Creations',
    hero_subtitle: 'Web/Mobile Designer & Developer',
    hero_description: 'Code maintenance, repair and creation',
    contact_title: 'Contact',
    contact_email_label: 'Email',
    contact_whatsapp_label: 'WhatsApp',
    skills_title: 'Skills',
    skill_android_title: 'Android',
    skill_android_desc: 'Root, hardware repairs, BootLoader unlocking, factory reset, app updates, ByPass...',
    skill_windows_title: 'Windows',
    skill_windows_desc: 'Maintenance, repairs, hardware updates, software and hardware installations, system optimization, license sales on laptops and desktops, purchase quotes.',
    skill_mac_title: 'Macintosh',
    skill_mac_desc: 'OS "operating system" installation (depending on hardware).',
    skill_linux_title: 'Linux',
    skill_linux_desc: 'OS "operating system" installations for almost all distributions including KaliLinux (depending on hardware).',
    skill_lan_title: 'LAN & WLAN',
    skill_lan_desc: 'Router/modem tuning, Monitoring, N.A.S, Ethernet switch hardware installation and cabling, patch panels, configuration on selected servers.',
    skill_ftth_title: 'FTTH - Fiber Optics',
    skill_ftth_desc: 'Optical socket installation, line pulling, signal attenuation "speed" optimization.',
    services_title: 'Services',
    service_web: 'Web & Mobile Development',
    service_pc: 'PC Maintenance & Repair',
    service_phone: 'Smartphone Repair',
    service_net: 'Network Configuration',
    service_fiber: 'Fiber Optic Installation',
    service_sec: 'IT Security',
    hobby_title: 'Personal Hobby',
    hobby_disclaimer: '* While staying strictly within legal boundaries of course...',
    hobby_arcade_title: 'Arcade Cabinets',
    hobby_arcade_desc: 'Building custom arcade cabinets, FrontEnds and retro game emulators "Batocera, EmulationStation, RetroArch, Recalbox, LaunchBox/BigBox, Pegasus..." Mame, ScummVM, PS3, Wii, Switch, Xbox and 360 etc...',
    hobby_console_title: 'Console Exploits',
    hobby_console_desc: 'Hacks "Exploits" on PS2, PS3, PS4, PS5 consoles "depending on firmware", local or remote PSN server creation for software, games and homebrews.',
    hobby_net_title: 'Network Monitoring',
    hobby_net_desc: 'LAN & WLAN network monitoring "Hacks"... and several web development creations.',
    hobby_drone_title: 'Drones',
    hobby_drone_desc: 'I also build custom drones by salvaging spare parts here and there.',
    hobby_elec_title: 'Electronics',
    hobby_elec_desc: 'Electrotechnical and electronic designs on Raspberry "Arduino", currently experimenting with Flipper Zero "signal amplification and many other utilities thanks to Arduino components... I love Teslas".',
    hobby_crypto_title: 'Crypto & Exploration',
    hobby_crypto_desc: 'I also dabble a bit in cryptocurrency "lightly" wallet creation, trading, buying and losses that come with it... The Deep is my playground especially the Dark side where the real answers lie... "Tor and newsgroups"... there you go... now you know a little more about me.',
    creations_title: 'My Creations',
    creations_intro: 'Discover some of my personal projects and technical demos.',
    crea_deeppass_desc: 'Secure password manager',
    crea_shizuku_desc: 'Call recording utility powered by Shizuku',
    crea_intermec_desc: 'Intermec SG20T barcode scanner configuration guide',
    crea_supabase_desc: 'Supabase backup and restore guide',
    crea_icarsoft_desc: 'Complete iCarsoft automotive diagnostic guide',
    crea_ps3dev_desc: 'PS3 development documentation and guide',
    crea_ps2classics_desc: 'PS2 Classics conversion and launcher guide for PS3',
    crea_ps3aides_desc: 'PS3 help portal, tutorials and resources',
    crea_xlink_desc: 'PS3 private servers and XLink Kai configuration',
    crea_devis_desc: 'Professional quote and billing generator',
    crea_cleanv2_desc: 'Advanced file cleaning and management utility',
    crea_conso_desc: 'Interactive bar counter consumption manager',
    crea_kb_desc: 'Interactive French AZERTY virtual keyboard',
    crea_bg_desc: 'Dynamic background editor',
    crea_buzz_desc: 'Buzz puzzle game',
    crea_java2_desc: 'Advanced Java experiments',
    crea_payday_desc: 'Payroll and budget calculator',
    crea_pass_desc: 'Password generator and strength checker',
    crea_sound_desc: 'Interactive sound mixing board',
    crea_dice_desc: 'Dice simulator with 3D animations',
    crea_matrix_desc: 'Matrix visual effect with particles',
    crea_blackjack_desc: 'BlackJack game with cyberpunk interface',
    crea_clock_desc: 'Digital clock with visual effects',
    footer_pricing: 'For any service request, feel free to contact me directly via email or WhatsApp.',
    footer_rights: 'All rights reserved'
  }
};

(function () {
  var LANG_KEY = 'site-lang';
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));
  var menuToggle = document.getElementById('menuToggle');
  var mainNav = document.querySelector('.main-nav');
  var fullscreenToggle = document.getElementById('fullscreenToggle');

  /* =============================================
     FONCTION D'APPLICATION DE LA LANGUE (FR / EN)
     ============================================= */
  function applyLanguage(lang) {
    // Sécurité : uniquement 'fr' ou 'en'
    var targetLang = (lang === 'en') ? 'en' : 'fr';
    var dict = I18N[targetLang];
    if (!dict) return;

    document.documentElement.lang = targetLang;

    var elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang') === targetLang;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    try {
      localStorage.setItem(LANG_KEY, targetLang);
    } catch (e) {}

    if (window.themeSounds && typeof window.themeSounds.refreshLabel === 'function') {
      window.themeSounds.refreshLabel();
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-lang');
      applyLanguage(chosen);
    });
  });

  // Initialisation de la langue au chargement (défaut : français)
  var savedLang = null;
  try {
    savedLang = localStorage.getItem(LANG_KEY);
  } catch (e) {}

  var initialLang = (savedLang === 'en' || savedLang === 'fr') ? savedLang : 'fr';
  applyLanguage(initialLang);

  /* =============================================
     MENU HAMBURGER MOBILE
     ============================================= */
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded ? 'true' : 'false');
      mainNav.classList.toggle('active');
    });

    var navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (mainNav.classList.contains('active')) {
          menuToggle.setAttribute('aria-expanded', 'false');
          mainNav.classList.remove('active');
        }
      });
    });
  }

  /* =============================================
     MODE PLEIN ÉCRAN
     ============================================= */
  if (fullscreenToggle) {
    fullscreenToggle.addEventListener('click', function () {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(function () {});
      } else {
        document.exitFullscreen();
      }
    });
  }
})();

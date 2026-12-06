import { ThemeId } from '../data/themes';

export type LangCode = 'ar' | 'fr' | 'en' | 'es';

export interface LanguageOption {
  code: LangCode;
  label: string;
  nativeLabel: string;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ar', label: 'العربية', nativeLabel: 'العربية', dir: 'rtl' },
  { code: 'fr', label: 'Français', nativeLabel: 'FR', dir: 'ltr' },
  { code: 'en', label: 'English', nativeLabel: 'EN', dir: 'ltr' },
  { code: 'es', label: 'Español', nativeLabel: 'ES', dir: 'ltr' },
];

export interface TranslationBundle {
  brandName: string;
  nav: {
    featured: string;
    stations: string;
    countries: string;
    favorites: string;
    designer: string;
  };
  customizeButton: string;
  appearanceBar: {
    themeLabel: string;
    languageLabel: string;
  };
  themes: Record<ThemeId, string>;
  slideshow: {
    listenNow: string;
    pauseNow: string;
    highDefStream: string;
    prevSlide: string;
    nextSlide: string;
    pauseAuto: string;
    resumeAuto: string;
    ariaLabel: string;
  };
  explorer: {
    tabBrowse: string;
    tabFavorites: string;
    tabRecent: string;
    searchPlaceholder: string;
    globalSearchBtn: string;
    clearGlobalSearch: string;
    randomStation: string;
    favoritesHeading: string;
    recentHeading: string;
    globalSearchHeading: string;
    stationCountUnit: string;
    fallbackNotice: string;
    emptyFavoritesTitle: string;
    emptyFavoritesSub: string;
    emptyRecentTitle: string;
    emptyRecentSub: string;
    emptyBrowseTitle: string;
    emptyBrowseSub: string;
    showMore: string;
    remaining: string;
    addFavorite: string;
    removeFavorite: string;
  };
  regions: Record<'all' | 'europe' | 'arab' | 'americas' | 'asia', string>;
  genres: Record<
    'all' | 'news' | 'music' | 'jazz' | 'classical' | 'electronic' | 'rock' | 'culture',
    string
  >;
  countries: Record<string, string>;
  player: {
    idleSubtitle: string;
    loading: string;
    liveSuffix: string;
    paused: string;
    error: string;
    prev: string;
    next: string;
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    volume: string;
  };
  designer: {
    kicker: string;
    name: string;
    latinName: string;
    role: string;
    bio: string;
    copyright: string;
  };
  ticker: {
    badge: string;
    nowPlayingPrefix: string;
    editBtn: string;
    saveBtn: string;
    cancelBtn: string;
    resetBtn: string;
    placeholder: string;
    defaultMessages: string[];
  };
  stationGroups: {
    'dz-national': string;
    'dz-regional': string;
    arab: string;
    intl: string;
    groupedToggle: string;
  };
  pwa: {
    installButton: string;
    modalTitle: string;
    modalSubtitle: string;
    installNowBtn: string;
    guideTitle: string;
    androidTab: string;
    iosTab: string;
    androidSteps: string[];
    iosSteps: string[];
    laterBtn: string;
    closeAria: string;
  };
}

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  ar: {
    brandName: 'MEDJ-RADIO',
    nav: {
      featured: 'المختارات',
      stations: 'المحطات',
      countries: 'الدول',
      favorites: 'المفضلة',
      designer: 'المصمم',
    },
    customizeButton: 'المظهر واللغة',
    appearanceBar: {
      themeLabel: 'المظهر',
      languageLabel: 'اللغة',
    },
    themes: {
      'nordic-light': 'النهاري الهادئ',
      'ivory-amber': 'العاجي الدافئ',
      'ocean-breeze': 'نسيم المحيط',
      'rose-quartz': 'الوردي الراقي',
      'sahara-sand': 'رمال الصحراء',
      'midnight-slate': 'ليلي عميق',
      'emerald-night': 'الزمردي الداكن',
      'indigo-night': 'الكحلي الملكي',
      'crimson-velvet': 'المخملي القرمزي',
      'royal-plum': 'الأرجواني الملكي',
      'obsidian-gold': 'الأسود والذهبي',
    },
    slideshow: {
      listenNow: 'استمع الآن',
      pauseNow: 'إيقاف مؤقت',
      highDefStream: 'بث إذاعي عالي الدقة',
      prevSlide: 'الشريحة السابقة',
      nextSlide: 'الشريحة التالية',
      pauseAuto: 'إيقاف العرض التلقائي',
      resumeAuto: 'استئناف العرض التلقائي',
      ariaLabel: 'عرض الإذاعات المختارة',
    },
    explorer: {
      tabBrowse: 'دليل الإذاعات',
      tabFavorites: 'المفضلة',
      tabRecent: 'الأخيرة',
      searchPlaceholder: 'ابحث عن محطة أو نوع موسيقى (مثلاً: Jazz, BBC, FIP)...',
      globalSearchBtn: 'بحث عالمي',
      clearGlobalSearch: 'إلغاء البحث العالمي',
      randomStation: 'محطة عشوائية',
      favoritesHeading: 'المحطات المفضلة',
      recentHeading: 'المحطات المشغّلة مؤخراً',
      globalSearchHeading: 'نتائج البحث العالمي',
      stationCountUnit: 'محطة',
      fallbackNotice: 'تم عرض القائمة المنتقاة الموثوقة لتعذر الوصول المؤقت إلى الدليل الخارجي.',
      emptyFavoritesTitle: 'لا توجد محطات في المفضلة بعد',
      emptyFavoritesSub: 'اضغط على رمز القلب في أي محطة لحفظها هنا.',
      emptyRecentTitle: 'لم تقم بتشغيل أي محطة بعد',
      emptyRecentSub: 'اختر أي إذاعة من الدليل لبدء الاستماع.',
      emptyBrowseTitle: 'لا توجد محطات مطابقة لخيارات البحث الحالية',
      emptyBrowseSub: 'جرّب تغيير التصنيف أو البحث في الدليل العالمي.',
      showMore: 'عرض المزيد',
      remaining: 'متبقية',
      addFavorite: 'إضافة إلى المفضلة',
      removeFavorite: 'إزالة من المفضلة',
    },
    regions: {
      all: 'كل المناطق',
      europe: 'أوروبا وتركيا',
      arab: 'العالم العربي',
      americas: 'الأمريكيتان',
      asia: 'آسيا وأستراليا',
    },
    genres: {
      all: 'كل التصنيفات',
      news: 'أخبار وحوار',
      music: 'موسيقى عامة',
      jazz: 'جاز وسول',
      classical: 'كلاسيك',
      electronic: 'هادئ وإلكترونيك',
      rock: 'روك وإندي',
      culture: 'ثقافة وتراث',
    },
    countries: {
      FEATURED: 'مختارات عالمية',
      ARAB_ALL: 'كل الإذاعات العربية',
      FR: 'فرنسا',
      GB: 'بريطانيا',
      US: 'أمريكا',
      DE: 'ألمانيا',
      CH: 'سويسرا',
      ES: 'إسبانيا',
      IT: 'إيطاليا',
      NL: 'هولندا',
      PT: 'البرتغال',
      SE: 'السويد',
      GR: 'اليونان',
      TR: 'تركيا',
      DZ: 'الجزائر',
      MA: 'المغرب',
      TN: 'تونس',
      EG: 'مصر',
      SA: 'السعودية',
      AE: 'الإمارات',
      LB: 'لبنان',
      QA: 'قطر',
      JO: 'الأردن',
      KW: 'الكويت',
      CA: 'كندا',
      BR: 'البرازيل',
      JP: 'اليابان',
      KR: 'كوريا',
      AU: 'أستراليا',
    },
    player: {
      idleSubtitle: 'اختر محطة لبدء البث المباشر',
      loading: 'جاري الاتصال بالبث...',
      liveSuffix: 'بث مباشر',
      paused: 'متوقف مؤقتاً',
      error: 'تعذّر تشغيل هذا البث — جرّب محطة أخرى',
      prev: 'المحطة السابقة',
      next: 'المحطة التالية',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      mute: 'كتم الصوت',
      unmute: 'إلغاء كتم الصوت',
      volume: 'مستوى الصوت',
    },
    designer: {
      kicker: 'تصميم وتطوير الواجهة',
      name: 'بن مجغاية محمد',
      latinName: 'BENMEDJEGHAIA MOHAMED',
      role: 'مصمم ومطور تجارب الويب الصوتية والواجهات الحديثة',
      bio: 'صُمّمت هذه المنصة بعناية لتجمع بين صفاء التصميم وسهولة الوصول إلى أشهر الإذاعات العالمية بنقرة واحدة.',
      copyright: 'MEDJ-RADIO — جميع الحقوق محفوظة',
    },
    ticker: {
      badge: 'شريط متحرك',
      nowPlayingPrefix: 'يُبث الآن:',
      editBtn: 'اكتب نصك هنا',
      saveBtn: 'حفظ',
      cancelBtn: 'إلغاء',
      resetBtn: 'الافتراضي',
      placeholder: 'اكتب أي رسالة أو نص تريد عرضه في الشريط المتحرك...',
      defaultMessages: [
        'مرحباً بكم في MEDJ-RADIO — استمع إلى أشهر الإذاعات الجزائرية والعربية والعالمية مباشرة',
        'باقة كاملة من الإذاعات الوطنية والجهوية الجزائرية وإذاعات العالم العربي',
        'يمكنك كتابة أي نص أو رسالة مخصصة هنا من زر التعديل',
        'تصميم وتطوير: بن مجغاية محمد',
      ],
    },
    stationGroups: {
      'dz-national': 'الإذاعات الوطنية والموضوعاتية — الجزائر',
      'dz-regional': 'الإذاعات الجهوية (الولايات) — الجزائر',
      arab: 'إذاعات العالم العربي والدولية الناطقة بالعربية',
      intl: 'الإذاعات العالمية والمحطات الدولية',
      groupedToggle: 'ترتيب حسب الفئات',
    },
    pwa: {
      installButton: 'تثبيت التطبيق',
      modalTitle: 'ثبّت تطبيق MEDJ-RADIO على هاتفك',
      modalSubtitle: 'أضف الإذاعة إلى شاشتك الرئيسية للوصول السريع والاستماع مباشرة في وضع التطبيق الكامل.',
      installNowBtn: 'تثبيت التطبيق الآن',
      guideTitle: 'طريقة التثبيت خطوة بخطوة:',
      androidTab: 'أندرويد (Chrome)',
      iosTab: 'آيفون (Safari)',
      androidSteps: [
        'اضغط على زر القائمة (⋮) أعلى يسار أو يمين المتصفح.',
        'اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».',
        'اضغط على «تثبيت» لتظهر أيقونة MEDJ-RADIO على هاتفك.',
      ],
      iosSteps: [
        'اضغط على زر «مشاركة» (Share) في شريط سفاري السفلي.',
        'مرّر للأسفل واختر «إضافة إلى الشاشة الرئيسية».',
        'اضغط على «إضافة» أعلى الشاشة لتثبيت التطبيق.',
      ],
      laterBtn: 'لاحقاً',
      closeAria: 'إغلاق نافذة التثبيت',
    },
  },

  fr: {
    brandName: 'MEDJ-RADIO',
    nav: {
      featured: 'Sélection',
      stations: 'Stations',
      countries: 'Pays',
      favorites: 'Favoris',
      designer: 'Designer',
    },
    customizeButton: 'Thème & Langue',
    appearanceBar: {
      themeLabel: 'Thème',
      languageLabel: 'Langue',
    },
    themes: {
      'nordic-light': 'Studio Nordique',
      'ivory-amber': 'Ivoire & Ambre',
      'ocean-breeze': 'Brise Océane',
      'rose-quartz': 'Quartz Rose',
      'sahara-sand': 'Sable du Sahara',
      'midnight-slate': 'Ardoise Nuit',
      'emerald-night': 'Émeraude Sombre',
      'indigo-night': 'Indigo Royal',
      'crimson-velvet': 'Velours Carmin',
      'royal-plum': 'Prune Royale',
      'obsidian-gold': 'Obsidienne & Or',
    },
    slideshow: {
      listenNow: 'Écouter en direct',
      pauseNow: 'Mettre en pause',
      highDefStream: 'Flux radio haute fidélité',
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      pauseAuto: 'Mettre le diaporama en pause',
      resumeAuto: 'Reprendre le diaporama',
      ariaLabel: 'Diaporama des radios en vedette',
    },
    explorer: {
      tabBrowse: 'Annuaire',
      tabFavorites: 'Favoris',
      tabRecent: 'Récents',
      searchPlaceholder: 'Rechercher une radio ou un genre (ex: Jazz, FIP, BBC)...',
      globalSearchBtn: 'Recherche globale',
      clearGlobalSearch: 'Effacer la recherche',
      randomStation: 'Radio aléatoire',
      favoritesHeading: 'Stations favorites',
      recentHeading: 'Écoutées récemment',
      globalSearchHeading: 'Résultats mondiaux',
      stationCountUnit: 'stations',
      fallbackNotice: 'Liste vérifiée affichée suite à une indisponibilité temporaire de l’annuaire.',
      emptyFavoritesTitle: 'Aucun favori enregistré',
      emptyFavoritesSub: 'Cliquez sur le cœur d’une station pour l’ajouter ici.',
      emptyRecentTitle: 'Aucune écoute récente',
      emptyRecentSub: 'Sélectionnez une radio dans l’annuaire pour commencer.',
      emptyBrowseTitle: 'Aucune station ne correspond à votre filtre',
      emptyBrowseSub: 'Essayez un autre genre ou lancez une recherche globale.',
      showMore: 'Afficher plus',
      remaining: 'restantes',
      addFavorite: 'Ajouter aux favoris',
      removeFavorite: 'Retirer des favoris',
    },
    regions: {
      all: 'Toutes régions',
      europe: 'Europe & Turquie',
      arab: 'Monde Arabe',
      americas: 'Amériques',
      asia: 'Asie & Océanie',
    },
    genres: {
      all: 'Tous genres',
      news: 'Actualités & Débats',
      music: 'Musique variée',
      jazz: 'Jazz & Soul',
      classical: 'Classique',
      electronic: 'Chill & Électro',
      rock: 'Rock & Indie',
      culture: 'Culture & Monde',
    },
    countries: {
      FEATURED: 'Sélection Mondiale',
      ARAB_ALL: 'Toutes les Radios Arabes',
      FR: 'France',
      GB: 'Royaume-Uni',
      US: 'États-Unis',
      DE: 'Allemagne',
      CH: 'Suisse',
      ES: 'Espagne',
      IT: 'Italie',
      NL: 'Pays-Bas',
      PT: 'Portugal',
      SE: 'Suède',
      GR: 'Grèce',
      TR: 'Turquie',
      DZ: 'Algérie',
      MA: 'Maroc',
      TN: 'Tunisie',
      EG: 'Égypte',
      SA: 'Arabie Saoudite',
      AE: 'Émirats Arabes Unis',
      LB: 'Liban',
      QA: 'Qatar',
      JO: 'Jordanie',
      KW: 'Koweït',
      CA: 'Canada',
      BR: 'Brésil',
      JP: 'Japon',
      KR: 'Corée du Sud',
      AU: 'Australie',
    },
    player: {
      idleSubtitle: 'Choisissez une station pour démarrer l’écoute',
      loading: 'Connexion au flux...',
      liveSuffix: 'En direct',
      paused: 'En pause',
      error: 'Flux indisponible — essayez une autre radio',
      prev: 'Station précédente',
      next: 'Station suivante',
      play: 'Lire',
      pause: 'Pause',
      mute: 'Couper le son',
      unmute: 'Réactiver le son',
      volume: 'Volume',
    },
    designer: {
      kicker: 'Conception & Développement',
      name: 'BENMEDJEGHAIA MOHAMED',
      latinName: 'بن مجغاية محمد',
      role: 'Designer d’interfaces & créateur d’expériences web audio',
      bio: 'Une plateforme pensée avec soin pour offrir une écoute fluide, un design apaisant et un accès direct aux plus belles radios du monde.',
      copyright: 'MEDJ-RADIO — Tous droits réservés',
    },
    ticker: {
      badge: 'Bandeau défilant',
      nowPlayingPrefix: 'En direct :',
      editBtn: 'Écrire un texte',
      saveBtn: 'Valider',
      cancelBtn: 'Annuler',
      resetBtn: 'Défaut',
      placeholder: 'Écrivez ici n’importe quel message à faire défiler...',
      defaultMessages: [
        'Bienvenue sur MEDJ-RADIO — Écoutez les radios algériennes, arabes et internationales en direct',
        'Toutes les chaînes nationales et régionales algériennes disponibles en un clic',
        'Cliquez sur « Écrire un texte » pour personnaliser ce bandeau défilant',
        'Design & Développement : BENMEDJEGHAIA MOHAMED',
      ],
    },
    stationGroups: {
      'dz-national': 'Chaînes Nationales & Thématiques — Algérie',
      'dz-regional': 'Radios Régionales (Wilayas) — Algérie',
      arab: 'Radios du Monde Arabe & Internationales Arabes',
      intl: 'Radios Internationales & Mondiales',
      groupedToggle: 'Affichage organisé',
    },
    pwa: {
      installButton: "Installer l'app",
      modalTitle: 'Installer MEDJ-RADIO sur votre téléphone',
      modalSubtitle: "Ajoutez la radio sur votre écran d'accueil pour un accès direct en un geste, comme une vraie application.",
      installNowBtn: 'Installer maintenant',
      guideTitle: 'Marche à suivre sur téléphone :',
      androidTab: 'Android (Chrome)',
      iosTab: 'iPhone / iPad (Safari)',
      androidSteps: [
        'Appuyez sur le menu (⋮) en haut à droite de votre navigateur.',
        "Choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil ».",
        'Confirmez en appuyant sur « Installer ».',
      ],
      iosSteps: [
        'Appuyez sur le bouton « Partager » (icône carré avec flèche) en bas de Safari.',
        "Faites défiler vers le bas et touchez « Sur l'écran d'accueil ».",
        'Appuyez sur « Ajouter » en haut à droite pour terminer.',
      ],
      laterBtn: 'Plus tard',
      closeAria: "Fermer la fenêtre d'installation",
    },
  },

  en: {
    brandName: 'MEDJ-RADIO',
    nav: {
      featured: 'Featured',
      stations: 'Stations',
      countries: 'Countries',
      favorites: 'Favorites',
      designer: 'Designer',
    },
    customizeButton: 'Theme & Language',
    appearanceBar: {
      themeLabel: 'Theme',
      languageLabel: 'Language',
    },
    themes: {
      'nordic-light': 'Nordic Light',
      'ivory-amber': 'Ivory & Amber',
      'ocean-breeze': 'Ocean Breeze',
      'rose-quartz': 'Rose Quartz',
      'sahara-sand': 'Sahara Sand',
      'midnight-slate': 'Midnight Slate',
      'emerald-night': 'Emerald Night',
      'indigo-night': 'Royal Indigo',
      'crimson-velvet': 'Crimson Velvet',
      'royal-plum': 'Royal Plum',
      'obsidian-gold': 'Obsidian Gold',
    },
    slideshow: {
      listenNow: 'Listen Live',
      pauseNow: 'Pause Stream',
      highDefStream: 'High-Fidelity Broadcast',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      pauseAuto: 'Pause slideshow',
      resumeAuto: 'Resume slideshow',
      ariaLabel: 'Featured radio stations slideshow',
    },
    explorer: {
      tabBrowse: 'Directory',
      tabFavorites: 'Favorites',
      tabRecent: 'Recent',
      searchPlaceholder: 'Search stations or genres (e.g. Jazz, BBC, FIP)...',
      globalSearchBtn: 'Global Search',
      clearGlobalSearch: 'Clear Global Search',
      randomStation: 'Random Station',
      favoritesHeading: 'Favorite Stations',
      recentHeading: 'Recently Played',
      globalSearchHeading: 'Global Search Results',
      stationCountUnit: 'stations',
      fallbackNotice: 'Showing curated reliable stations while the external directory is unreachable.',
      emptyFavoritesTitle: 'No favorite stations yet',
      emptyFavoritesSub: 'Click the heart icon on any station card to save it here.',
      emptyRecentTitle: 'No listening history yet',
      emptyRecentSub: 'Pick any radio station from the directory to start listening.',
      emptyBrowseTitle: 'No stations match your current filters',
      emptyBrowseSub: 'Try another genre or run a global search across all countries.',
      showMore: 'Show more',
      remaining: 'remaining',
      addFavorite: 'Add to favorites',
      removeFavorite: 'Remove from favorites',
    },
    regions: {
      all: 'All Regions',
      europe: 'Europe & Turkey',
      arab: 'Arab World',
      americas: 'Americas',
      asia: 'Asia & Oceania',
    },
    genres: {
      all: 'All Genres',
      news: 'News & Talk',
      music: 'Variety & Pop',
      jazz: 'Jazz & Soul',
      classical: 'Classical',
      electronic: 'Chill & Electronic',
      rock: 'Rock & Indie',
      culture: 'Culture & World',
    },
    countries: {
      FEATURED: 'Global Picks',
      ARAB_ALL: 'All Arab Stations',
      FR: 'France',
      GB: 'United Kingdom',
      US: 'United States',
      DE: 'Germany',
      CH: 'Switzerland',
      ES: 'Spain',
      IT: 'Italy',
      NL: 'Netherlands',
      PT: 'Portugal',
      SE: 'Sweden',
      GR: 'Greece',
      TR: 'Turkey',
      DZ: 'Algeria',
      MA: 'Morocco',
      TN: 'Tunisia',
      EG: 'Egypt',
      SA: 'Saudi Arabia',
      AE: 'UAE',
      LB: 'Lebanon',
      QA: 'Qatar',
      JO: 'Jordan',
      KW: 'Kuwait',
      CA: 'Canada',
      BR: 'Brazil',
      JP: 'Japan',
      KR: 'South Korea',
      AU: 'Australia',
    },
    player: {
      idleSubtitle: 'Select a station to start live streaming',
      loading: 'Connecting to stream...',
      liveSuffix: 'Live',
      paused: 'Paused',
      error: 'Stream unavailable — try another station',
      prev: 'Previous station',
      next: 'Next station',
      play: 'Play',
      pause: 'Pause',
      mute: 'Mute',
      unmute: 'Unmute',
      volume: 'Volume',
    },
    designer: {
      kicker: 'Designed & Crafted By',
      name: 'BENMEDJEGHAIA MOHAMED',
      latinName: 'بن مجغاية محمد',
      role: 'UI/UX Designer & Modern Audio Web Architect',
      bio: 'Crafted with visual restraint and attention to detail to connect listeners with iconic radio broadcasts around the world.',
      copyright: 'MEDJ-RADIO — All rights reserved',
    },
    ticker: {
      badge: 'Live Ticker',
      nowPlayingPrefix: 'Now Playing:',
      editBtn: 'Write custom text',
      saveBtn: 'Save',
      cancelBtn: 'Cancel',
      resetBtn: 'Reset',
      placeholder: 'Type any custom message to scroll across the banner...',
      defaultMessages: [
        'Welcome to MEDJ-RADIO — Stream Algerian, Arab, and international radio stations live',
        'Complete collection of Algerian national & regional radios plus Arab World stations',
        'Click "Write custom text" to display your own scrolling announcement here',
        'Designed by BENMEDJEGHAIA MOHAMED',
      ],
    },
    stationGroups: {
      'dz-national': 'Algerian National & Thematic Radios',
      'dz-regional': 'Algerian Regional Radios (Wilayas)',
      arab: 'Arab World & International Arabic Stations',
      intl: 'International & Global Stations',
      groupedToggle: 'Organized by group',
    },
    pwa: {
      installButton: 'Install App',
      modalTitle: 'Install MEDJ-RADIO on Your Phone',
      modalSubtitle: 'Add the radio to your home screen for instant one-tap listening in a clean standalone app view.',
      installNowBtn: 'Install App Now',
      guideTitle: 'How to install on your phone:',
      androidTab: 'Android (Chrome)',
      iosTab: 'iPhone / iPad (Safari)',
      androidSteps: [
        'Tap the browser menu (⋮) at the top corner.',
        'Select "Install app" or "Add to Home screen".',
        'Tap "Install" to place MEDJ-RADIO on your home screen.',
      ],
      iosSteps: [
        'Tap the Share button at the bottom of Safari.',
        'Scroll down and tap "Add to Home Screen".',
        'Tap "Add" in the top corner to finish.',
      ],
      laterBtn: 'Later',
      closeAria: 'Close installation dialog',
    },
  },

  es: {
    brandName: 'MEDJ-RADIO',
    nav: {
      featured: 'Destacados',
      stations: 'Emisoras',
      countries: 'Países',
      favorites: 'Favoritos',
      designer: 'Diseñador',
    },
    customizeButton: 'Tema e Idioma',
    appearanceBar: {
      themeLabel: 'Tema',
      languageLabel: 'Idioma',
    },
    themes: {
      'nordic-light': 'Nórdico Claro',
      'ivory-amber': 'Marfil y Ámbar',
      'ocean-breeze': 'Brisa Oceánica',
      'rose-quartz': 'Cuarzo Rosa',
      'sahara-sand': 'Arena del Sáhara',
      'midnight-slate': 'Pizarra Nocturna',
      'emerald-night': 'Esmeralda Oscuro',
      'indigo-night': 'Índigo Real',
      'crimson-velvet': 'Terciopelo Carmesí',
      'royal-plum': 'Ciruela Real',
      'obsidian-gold': 'Obsidiana y Oro',
    },
    slideshow: {
      listenNow: 'Escuchar ahora',
      pauseNow: 'Pausar',
      highDefStream: 'Transmisión en alta fidelidad',
      prevSlide: 'Diapositiva anterior',
      nextSlide: 'Siguiente diapositiva',
      pauseAuto: 'Pausar presentación',
      resumeAuto: 'Reanudar presentación',
      ariaLabel: 'Emisoras destacadas',
    },
    explorer: {
      tabBrowse: 'Directorio',
      tabFavorites: 'Favoritos',
      tabRecent: 'Recientes',
      searchPlaceholder: 'Buscar emisora o género (ej: Jazz, BBC, FIP)...',
      globalSearchBtn: 'Búsqueda global',
      clearGlobalSearch: 'Limpiar búsqueda',
      randomStation: 'Emisora aleatoria',
      favoritesHeading: 'Emisoras favoritas',
      recentHeading: 'Escuchadas recientemente',
      globalSearchHeading: 'Resultados globales',
      stationCountUnit: 'emisoras',
      fallbackNotice: 'Mostrando emisoras verificadas mientras el directorio externo no responde.',
      emptyFavoritesTitle: 'Aún no tienes favoritos',
      emptyFavoritesSub: 'Pulsa el corazón en cualquier emisora para guardarla aquí.',
      emptyRecentTitle: 'Sin historial reciente',
      emptyRecentSub: 'Elige cualquier emisora para comenzar a escuchar.',
      emptyBrowseTitle: 'No hay emisoras con estos filtros',
      emptyBrowseSub: 'Prueba otro género o realiza una búsqueda global.',
      showMore: 'Mostrar más',
      remaining: 'restantes',
      addFavorite: 'Añadir a favoritos',
      removeFavorite: 'Quitar de favoritos',
    },
    regions: {
      all: 'Todas las regiones',
      europe: 'Europa y Turquía',
      arab: 'Mundo Árabe',
      americas: 'Américas',
      asia: 'Asia y Oceanía',
    },
    genres: {
      all: 'Todos los géneros',
      news: 'Noticias y Debate',
      music: 'Música variada',
      jazz: 'Jazz y Soul',
      classical: 'Clásica',
      electronic: 'Chill y Electrónica',
      rock: 'Rock e Indie',
      culture: 'Cultura y Mundo',
    },
    countries: {
      FEATURED: 'Selección Global',
      ARAB_ALL: 'Todas las Radios Árabes',
      FR: 'Francia',
      GB: 'Reino Unido',
      US: 'Estados Unidos',
      DE: 'Alemania',
      CH: 'Suiza',
      ES: 'España',
      IT: 'Italia',
      NL: 'Países Bajos',
      PT: 'Portugal',
      SE: 'Suecia',
      GR: 'Grecia',
      TR: 'Turquía',
      DZ: 'Argelia',
      MA: 'Marruecos',
      TN: 'Túnez',
      EG: 'Egipto',
      SA: 'Arabia Saudita',
      AE: 'Emiratos Árabes',
      LB: 'Líbano',
      QA: 'Catar',
      JO: 'Jordania',
      KW: 'Kuwait',
      CA: 'Canadá',
      BR: 'Brasil',
      JP: 'Japón',
      KR: 'Corea del Sur',
      AU: 'Australia',
    },
    player: {
      idleSubtitle: 'Elige una emisora para iniciar la transmisión',
      loading: 'Conectando...',
      liveSuffix: 'En vivo',
      paused: 'En pausa',
      error: 'Transmisión no disponible — prueba otra emisora',
      prev: 'Emisora anterior',
      next: 'Siguiente emisora',
      play: 'Reproducir',
      pause: 'Pausar',
      mute: 'Silenciar',
      unmute: 'Activar sonido',
      volume: 'Volumen',
    },
    designer: {
      kicker: 'Diseño y Desarrollo',
      name: 'BENMEDJEGHAIA MOHAMED',
      latinName: 'بن مجغاية محمد',
      role: 'Diseñador de interfaces y experiencias web musicales',
      bio: 'Diseñada con elegancia y precisión para ofrecer una escucha agradable de las mejores emisoras del mundo.',
      copyright: 'MEDJ-RADIO — Todos los derechos reservados',
    },
    ticker: {
      badge: 'Texto móvil',
      nowPlayingPrefix: 'Sonando ahora:',
      editBtn: 'Escribir texto',
      saveBtn: 'Guardar',
      cancelBtn: 'Cancelar',
      resetBtn: 'Defecto',
      placeholder: 'Escribe cualquier texto personalizado para la cinta móvil...',
      defaultMessages: [
        'Bienvenido a MEDJ-RADIO — Emisoras argelinas, árabes e internacionales en directo',
        'Colección completa de radios nacionales y regionales de Argelia y del Mundo Árabe',
        'Pulsa "Escribir texto" para personalizar este mensaje deslizante',
        'Diseño y Desarrollo: BENMEDJEGHAIA MOHAMED',
      ],
    },
    stationGroups: {
      'dz-national': 'Radios Nacionales y Temáticas — Argelia',
      'dz-regional': 'Radios Regionales (Wilayas) — Argelia',
      arab: 'Emisoras del Mundo Árabe',
      intl: 'Emisoras Internacionales',
      groupedToggle: 'Vista organizada',
    },
    pwa: {
      installButton: 'Instalar app',
      modalTitle: 'Instalar MEDJ-RADIO en tu teléfono',
      modalSubtitle: 'Añade la radio a tu pantalla de inicio para escuchar al instante como una aplicación nativa.',
      installNowBtn: 'Instalar ahora',
      guideTitle: 'Cómo instalar en tu teléfono:',
      androidTab: 'Android (Chrome)',
      iosTab: 'iPhone / iPad (Safari)',
      androidSteps: [
        'Toca el menú (⋮) en la esquina superior del navegador.',
        'Selecciona «Instalar aplicación» o «Añadir a pantalla de inicio».',
        'Pulsa «Instalar» para añadir MEDJ-RADIO a tu móvil.',
      ],
      iosSteps: [
        'Pulsa el botón «Compartir» en la barra inferior de Safari.',
        'Desliza hacia abajo y toca «Añadir a pantalla de inicio».',
        'Toca «Añadir» arriba a la derecha para finalizar.',
      ],
      laterBtn: 'Más tarde',
      closeAria: 'Cerrar ventana de instalación',
    },
  },
};

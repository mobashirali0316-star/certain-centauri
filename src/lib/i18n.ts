export type Language = 'en' | 'es' | 'fr' | 'de' | 'hi';

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'es', 'fr', 'de', 'hi'];
export const NON_DEFAULT_LANGUAGES: Language[] = ['es', 'fr', 'de', 'hi'];

export function stripLangPrefix(pathname: string): string {
  const cleaned = pathname.replace(/^\/(es|fr|de|hi)(?=\/|$)/, '') || '/';
  if (cleaned === '/' || cleaned.endsWith('.html')) return cleaned;
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function localizePath(lang: Language | string, path: string): string {
  const normalized = path === '/' || path.endsWith('.html') ? path : path.endsWith('/') ? path : `${path}/`;
  if (!lang || lang === 'en') return normalized;
  return normalized === '/' ? `/${lang}/` : `/${lang}${normalized}`;
}

export function detectLangFromPath(pathname: string): Language {
  const seg = pathname.split('/').filter(Boolean)[0];
  if (seg && NON_DEFAULT_LANGUAGES.includes(seg as Language)) {
    return seg as Language;
  }
  return 'en';
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  hi: 'हिन्दी',
};

export interface Translations {
  // Meta & Hero
  pageTitle: string;
  pageDescription: string;
  heroEyebrow: string;
  title: string;
  subtitle: string;

  // Navigation & Header
  navDashboard: string;
  navHistory: string;
  navProfile: string;
  navAbout: string;
  navFaq: string;
  navContact: string;
  navPrivacy: string;
  navTerms: string;
  login: string;
  signUp: string;
  account: string;
  profileSettings: string;
  signOut: string;
  selectLanguage: string;
  toggleTheme: string;
  skipToMain: string;

  // Wizard Steps
  step1Label: string;
  step2Label: string;
  step3Label: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  nextBtn: string;
  backBtn: string;
  skipEqualBtn: string;
  skipUtilitiesBtn: string;
  seeResultsBtn: string;
  editInputsBtn: string;

  // Property & Bedrooms
  propertyDetails: string;
  propertyName: string;
  currency: string;
  totalMonthlyRent: string;
  numBedroomsLabel: string;
  bedroomsOption: string; // e.g. "{n} Bedrooms"
  moreOption: string;
  enterCustomNumber: string;
  roommateNamesLabel: string;
  bedroomNumber: string; // e.g. "Bedroom #{n}"
  roommateNumber: string; // e.g. "Roommate #{n}"
  roommateNamePlaceholder: string;

  // Calc methods & Room Details
  calcMethod: string;
  equalSplit: string;
  roomSize: string;
  advancedPerks: string;
  equalSplitMode: string;
  roomSizeMode: string;
  advancedPerksMode: string;
  roommatesAndRooms: string;
  addRoommate: string;
  name: string;
  roomTitle: string;
  roomPlaceholder: string;
  areaSqFt: string;
  detailsAndPerks: string;
  privatePerksLabel: string;
  roomFeatures: string;
  privateBath: string;
  walkInCloset: string;
  privateBalcony: string;
  garageSpot: string;
  customPerkPlaceholder: string;

  // Utilities
  sharedUtilities: string;
  addUtility: string;
  utilityNamePlaceholder: string;
  removeUtilityAria: string;

  // Results & Sidebar
  rentUtilitiesTable: string;
  rentBreakdown: string;
  baseRent: string;
  utilities: string;
  totalSplit: string;
  distribution: string;
  allocated100: string;
  cardsView: string;
  tableView: string;
  roommateCol: string;
  rentCol: string;
  utilitiesCol: string;
  totalCol: string;
  ofRentSuffix: string;
  rentShort: string;
  utilShort: string;
  splitCalcNotes: string;
  save: string;
  saving: string;
  share: string;
  shareSplit: string;
  downloadPdf: string;
  generatingPdf: string;
  downloadCsv: string;
  presets: string;
  guide: string;
  delete: string;
  perMonthSuffix: string;

  // Dynamic Calculator Explanations
  equalExplanation: string;
  sizeExplanationTemplate: string; // "{sqft} sq ft / {totalSqft} total sq ft ({pct}%)"
  customExplanationTemplate: string; // "Weighted score combining room size ({sqft} sq ft){perks}."
  sqFtUnit: string;

  // Share Modal
  shareModalTitle: string;
  shareModalSubtitle: string;
  shareDirectLink: string;
  copyLink: string;
  copied: string;
  shareTextLabel: string;
  copyTextSummary: string;
  exportFile: string;

  // Presets Modal
  presetsModalTitle: string;
  presetsModalSubtitle: string;

  // Auth Modal
  authWelcomeTitle: string;
  authWelcomeSubtitle: string;
  continueWithGoogle: string;
  orContinueWith: string;
  emailAddress: string;
  password: string;
  forgotPassword: string;
  signIn: string;
  noAccountPrompt: string;
  hasAccountPrompt: string;
  rememberedPasswordPrompt: string;
  welcomeBackTitle: string;
  welcomeBackSubtitle: string;
  createAccountTitle: string;
  createAccountSubtitle: string;
  createAccountBtn: string;
  resetPasswordTitle: string;
  resetPasswordSubtitle: string;
  sendResetLinkBtn: string;
  pleaseWait: string;
  closeModalAria: string;

  // Presets
  preset3BedName: string;
  preset3BedDesc: string;
  preset2BedName: string;
  preset2BedDesc: string;

  // Share Summary & CSV
  summaryHeader: string;
  summaryMethodLabel: string;
  summaryGrandTotalLabel: string;
  summaryBreakdownHeader: string;
  summaryTotalMonthlyLabel: string;
  summaryFooter: string;

  // Default Utilities & CSV
  defaultUtilElectric: string;
  defaultUtilWifi: string;
  defaultUtilWater: string;
  csvRoommateCol: string;
  csvRoomCol: string;
  csvRentShareCol: string;
  csvUtilShareCol: string;
  csvTotalShareCol: string;
  csvPctCol: string;
  csvTotalRent: string;
  csvTotalUtil: string;
  csvGrandTotal: string;

  // PDF Report
  pdfReportTitle: string;
  pdfCalcResults: string;
  pdfMethodLabel: string;
  pdfRoommatesLabel: string;
  pdfSharedUtilitiesCard: string;
  pdfGrandTotalCard: string;
  pdfWeightedFactors: string;
  pdfBreakdownTitle: string;
  pdfRoomHeader: string;
  pdfSplitExplanation: string;
  pdfFooter: string;
  pdfFilename: string;

  // Footer
  footerTagline: string;
  footerColCalculator: string;
  footerColLegal: string;
  footerColCompany: string;
  footerColLanguages: string;
  footerLinkCalculator: string;
  footerLinkFaq: string;
  footerLinkPrivacy: string;
  footerLinkTerms: string;
  footerLinkAbout: string;
  footerLinkContact: string;
  footerCopyright: string;
  footerZeroAds: string;
  footerNoAccount: string;
  footerFree: string;

  // Notifications
  saveSuccess: string;
  updateSuccess: string;
  saveError: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    pageTitle: 'Rent Split Calculator – Fair Roommate Rent | RentDivider',
    pageDescription:
      'Calculate a fair rent split for roommates based on room size, private bathrooms, amenities and shared utilities. Free calculator with PDF and CSV export.',
    heroEyebrow: 'Rent Split Calculator',
    title: 'Rent Split Calculator: Calculate Fair Roommate Rent',
    subtitle:
      'RentDivider is a free roommate rent split calculator that divides monthly rent equally, by bedroom square footage, or using a weighted score combining room size and private amenities (bath, closet, balcony, garage), while splitting shared utilities evenly. You get an instant per-roommate rent, utility, total, and percentage breakdown with shareable links, PDF, and CSV export.',

    navDashboard: 'Dashboard',
    navHistory: 'History',
    navProfile: 'Profile',
    navAbout: 'About',
    navFaq: 'FAQ',
    navContact: 'Contact',
    navPrivacy: 'Privacy Policy',
    navTerms: 'Terms',
    login: 'Login',
    signUp: 'Sign Up',
    account: 'Account',
    profileSettings: 'Profile Settings',
    signOut: 'Sign Out',
    selectLanguage: 'Select Language',
    toggleTheme: 'Toggle light/dark theme',
    skipToMain: 'Skip to main content',

    step1Label: 'Step 1 of 3 — Rent & Roommates',
    step2Label: 'Step 2 of 3 — Room Details & Amenities',
    step3Label: 'Step 3 of 3 — Shared Utilities & Bills',
    step1Title: 'Rent & Roommates',
    step2Title: 'Room Details & Amenities',
    step3Title: 'Shared Utilities & Bills',
    nextBtn: 'Next →',
    backBtn: '← Back',
    skipEqualBtn: 'Skip — use Equal Split',
    skipUtilitiesBtn: 'Skip utilities',
    seeResultsBtn: 'See Results →',
    editInputsBtn: '← Edit Inputs & Info',

    propertyDetails: 'Rent Details',
    propertyName: 'Property Name',
    currency: 'Currency',
    totalMonthlyRent: 'Total Monthly Rent',
    numBedroomsLabel: 'No. of Bedrooms / Roommates',
    bedroomsOption: '{n} Bedrooms',
    moreOption: 'More...',
    enterCustomNumber: 'Enter Custom Number',
    roommateNamesLabel: 'Roommate Names',
    bedroomNumber: 'Bedroom #{n}',
    roommateNumber: 'Roommate #{n}',
    roommateNamePlaceholder: 'Roommate Name',

    calcMethod: 'Calculation Method',
    equalSplit: 'Equal Split',
    roomSize: 'Room Size',
    advancedPerks: 'Advanced Perks',
    equalSplitMode: 'Equal Split Mode',
    roomSizeMode: 'Room Size Mode',
    advancedPerksMode: 'Advanced Perks Mode',
    roommatesAndRooms: 'Roommates & Rooms',
    addRoommate: '+ Add Roommate',
    name: 'Name',
    roomTitle: 'Room Title',
    roomPlaceholder: 'Bedroom',
    areaSqFt: 'Area (Sq Ft)',
    detailsAndPerks: 'Details & Perks',
    privatePerksLabel: 'Private Perks',
    roomFeatures: 'Room Features & Amenities',
    privateBath: 'Private Bath',
    walkInCloset: 'Walk-in Closet',
    privateBalcony: 'Private Balcony',
    garageSpot: 'Garage Spot',
    customPerkPlaceholder: 'Custom perk (e.g. Corner View)',

    sharedUtilities: 'Shared Utilities & Bills',
    addUtility: '+ Add Utility',
    utilityNamePlaceholder: 'Utility Name',
    removeUtilityAria: 'Remove utility',

    rentUtilitiesTable: 'Rent & Utilities Table',
    rentBreakdown: 'Rent Breakdown',
    baseRent: 'Base Rent',
    utilities: 'Utilities',
    totalSplit: 'Total Split',
    distribution: 'Distribution',
    allocated100: '100% Allocated',
    cardsView: 'Cards',
    tableView: 'Table',
    roommateCol: 'Roommate',
    rentCol: 'Rent',
    utilitiesCol: 'Utilities',
    totalCol: 'Total',
    ofRentSuffix: 'of rent',
    rentShort: 'Rent',
    utilShort: 'Util',
    splitCalcNotes: 'Split Calculation Notes',
    save: 'Save',
    saving: 'Saving...',
    share: 'Share',
    shareSplit: 'Share Split',
    downloadPdf: 'Download PDF',
    generatingPdf: 'Generating PDF...',
    downloadCsv: 'Download CSV',
    presets: 'Presets',
    guide: 'Guide',
    delete: 'Delete',
    perMonthSuffix: '/ mo',

    equalExplanation: 'Equal split mode (Total rent ÷ number of roommates).',
    sizeExplanationTemplate: 'Proportional room area ({sqft} sq ft / {totalSqft} total sq ft, {pct}%).',
    customExplanationTemplate: 'Weighted score combining room size ({sqft} sq ft){perks}.',
    sqFtUnit: 'sq ft',

    shareModalTitle: 'Share Rent Split Results',
    shareModalSubtitle: 'Copy shareable link or text for group chat',
    shareDirectLink: 'Shareable Direct Link',
    copyLink: 'Copy Link',
    copied: 'Copied!',
    shareTextLabel: 'Formatted WhatsApp / iMessage / Slack Text',
    copyTextSummary: 'Copy Text Summary',
    exportFile: 'Export file:',

    presetsModalTitle: 'Select Setup Preset',
    presetsModalSubtitle: 'Pre-fill property layout templates',

    authWelcomeTitle: 'Welcome to RentDivider',
    authWelcomeSubtitle: 'Sign in to save and manage your calculations.',
    continueWithGoogle: 'Continue with Google',
    orContinueWith: 'Or continue with',
    emailAddress: 'Email Address',
    password: 'Password',
    forgotPassword: 'Forgot password?',
    signIn: 'Sign In',
    noAccountPrompt: "Don't have an account?",
    hasAccountPrompt: 'Already have an account?',
    rememberedPasswordPrompt: 'Remembered your password?',
    welcomeBackTitle: 'Welcome back',
    welcomeBackSubtitle: 'Sign in to access your saved calculations.',
    createAccountTitle: 'Create an account',
    createAccountSubtitle: 'Start saving and sharing your roommate rent splits.',
    createAccountBtn: 'Create Account',
    resetPasswordTitle: 'Reset Password',
    resetPasswordSubtitle: 'Enter your email to receive a password reset link.',
    sendResetLinkBtn: 'Send Reset Link',
    pleaseWait: 'Please wait...',
    closeModalAria: 'Close modal',

    preset3BedName: '3 Bedroom Apartment (Master + 2 Guest)',
    preset3BedDesc: 'Master bedroom with private bath vs two guest bedrooms with shared bath.',
    preset2BedName: '2 Bedroom Condo',
    preset2BedDesc: 'Two bedrooms with distinct square footages.',

    summaryHeader: 'RENT SPLIT SUMMARY',
    summaryMethodLabel: 'Method',
    summaryGrandTotalLabel: 'Grand Total',
    summaryBreakdownHeader: 'ROOMMATE BREAKDOWN:',
    summaryTotalMonthlyLabel: 'Total Monthly',
    summaryFooter: 'Calculated fairly via RentDivider (rentdivider.com)',
    defaultUtilElectric: 'Electric & Gas',
    defaultUtilWifi: 'High-Speed Wi-Fi',
    defaultUtilWater: 'Water & Trash',
    csvRoommateCol: 'Roommate Name',
    csvRoomCol: 'Room Name',
    csvRentShareCol: 'Rent Share',
    csvUtilShareCol: 'Utility Share',
    csvTotalShareCol: 'Total Share',
    csvPctCol: 'Percentage of Rent',
    csvTotalRent: 'Total Rent',
    csvTotalUtil: 'Total Utilities',
    csvGrandTotal: 'Grand Total',
    pdfReportTitle: 'RENT SPLIT REPORT',
    pdfCalcResults: 'Rent Calculation Results',
    pdfMethodLabel: 'Method',
    pdfRoommatesLabel: 'Roommates',
    pdfSharedUtilitiesCard: 'SHARED UTILITIES',
    pdfGrandTotalCard: 'GRAND TOTAL',
    pdfWeightedFactors: 'Weighted Factors',
    pdfBreakdownTitle: 'Roommate Share Breakdown',
    pdfRoomHeader: 'Room / Bedroom',
    pdfSplitExplanation: 'Split Explanation',
    pdfFooter: 'Calculated fairly using RentDivider (rentdivider.com) — Zero arguments, fair splitting.',
    pdfFilename: 'RENT SPLIT REPORT.pdf',

    footerTagline: 'Fair, argument-free roommate rent split calculator based on room size, private amenities, and utilities.',
    footerColCalculator: 'Calculator',
    footerColLegal: 'Legal',
    footerColCompany: 'Company',
    footerColLanguages: 'Languages',
    footerLinkCalculator: 'Rent Split Calculator',
    footerLinkFaq: 'Fairness Guide & FAQ',
    footerLinkPrivacy: 'Privacy Policy',
    footerLinkTerms: 'Terms of Service',
    footerLinkAbout: 'About RentDivider',
    footerLinkContact: 'Contact Support',
    footerCopyright: 'RentDivider. Free Online Roommate Rent Calculator.',
    footerZeroAds: 'Zero Ads',
    footerNoAccount: 'No Account Required',
    footerFree: '100% Free',

    saveSuccess: 'Calculation saved successfully!',
    updateSuccess: 'Calculation updated successfully!',
    saveError: 'Failed to save calculation.',
  },

  es: {
    pageTitle: 'Calculadora de Alquiler – Alquiler Justo | RentDivider',
    pageDescription:
      'Calcula un reparto justo del alquiler entre compañeros según el tamaño de la habitación, baño privado, comodidades y gastos compartidos. Gratis con exportación a PDF y CSV.',
    heroEyebrow: 'Calculadora de Alquiler',
    title: 'Calculadora de Alquiler: Divide el Alquiler de Forma Justa',
    subtitle:
      'RentDivider es una calculadora gratuita para compañeros de piso que divide el alquiler mensual a partes iguales, por superficie de habitación o mediante puntuación ponderada de tamaño y ventajas privadas (baño, vestidor, balcón, garaje), repartiendo los servicios por igual. Obtienes el desglose exacto por persona con enlace compartible, PDF y CSV.',

    navDashboard: 'Panel',
    navHistory: 'Historial',
    navProfile: 'Perfil',
    navAbout: 'Acerca de',
    navFaq: 'Preguntas',
    navContact: 'Contacto',
    navPrivacy: 'Privacidad',
    navTerms: 'Términos',
    login: 'Iniciar sesión',
    signUp: 'Registrarse',
    account: 'Cuenta',
    profileSettings: 'Ajustes de Perfil',
    signOut: 'Cerrar sesión',
    selectLanguage: 'Seleccionar Idioma',
    toggleTheme: 'Cambiar tema claro/oscuro',
    skipToMain: 'Ir al contenido principal',

    step1Label: 'Paso 1 de 3 — Alquiler y Compañeros',
    step2Label: 'Paso 2 de 3 — Detalles y Ventajas',
    step3Label: 'Paso 3 de 3 — Gastos Compartidos',
    step1Title: 'Alquiler y Compañeros',
    step2Title: 'Detalles y Ventajas de la Habitación',
    step3Title: 'Servicios y Gastos Compartidos',
    nextBtn: 'Siguiente →',
    backBtn: '← Atrás',
    skipEqualBtn: 'Omitir — División igual',
    skipUtilitiesBtn: 'Omitir servicios',
    seeResultsBtn: 'Ver Resultados →',
    editInputsBtn: '← Editar Datos',

    propertyDetails: 'Detalles del Alquiler',
    propertyName: 'Nombre de la Propiedad',
    currency: 'Moneda',
    totalMonthlyRent: 'Alquiler Total Mensual',
    numBedroomsLabel: 'N.º de Habitaciones / Compañeros',
    bedroomsOption: '{n} Habitaciones',
    moreOption: 'Más...',
    enterCustomNumber: 'Número personalizado',
    roommateNamesLabel: 'Nombres de los Compañeros',
    bedroomNumber: 'Habitación #{n}',
    roommateNumber: 'Compañero #{n}',
    roommateNamePlaceholder: 'Nombre del compañero',

    calcMethod: 'Método de Cálculo',
    equalSplit: 'División Igual',
    roomSize: 'Tamaño de Habitación',
    advancedPerks: 'Ventajas Avanzadas',
    equalSplitMode: 'Modo División Igual',
    roomSizeMode: 'Modo Tamaño de Habitación',
    advancedPerksMode: 'Modo Ventajas Avanzadas',
    roommatesAndRooms: 'Compañeros y Habitaciones',
    addRoommate: '+ Añadir Compañero',
    name: 'Nombre',
    roomTitle: 'Nombre de Habitación',
    roomPlaceholder: 'Habitación',
    areaSqFt: 'Área (Pies²)',
    detailsAndPerks: 'Detalles y Ventajas',
    privatePerksLabel: 'Ventajas Privadas',
    roomFeatures: 'Características de la Habitación',
    privateBath: 'Baño Privado',
    walkInCloset: 'Vestidor',
    privateBalcony: 'Balcón Privado',
    garageSpot: 'Garaje',
    customPerkPlaceholder: 'Ventaja personalizada (ej. Vista)',

    sharedUtilities: 'Servicios Compartidos',
    addUtility: '+ Añadir Servicio',
    utilityNamePlaceholder: 'Nombre del servicio',
    removeUtilityAria: 'Eliminar servicio',

    rentUtilitiesTable: 'Tabla de Alquiler y Servicios',
    rentBreakdown: 'Desglose del Alquiler',
    baseRent: 'Alquiler Base',
    utilities: 'Servicios',
    totalSplit: 'Total Dividido',
    distribution: 'Distribución',
    allocated100: '100% Asignado',
    cardsView: 'Tarjetas',
    tableView: 'Tabla',
    roommateCol: 'Compañero',
    rentCol: 'Alquiler',
    utilitiesCol: 'Servicios',
    totalCol: 'Total',
    ofRentSuffix: 'del alquiler',
    rentShort: 'Alq.',
    utilShort: 'Serv.',
    splitCalcNotes: 'Notas del Cálculo',
    save: 'Guardar',
    saving: 'Guardando...',
    share: 'Compartir',
    shareSplit: 'Compartir',
    downloadPdf: 'Descargar PDF',
    generatingPdf: 'Generando PDF...',
    downloadCsv: 'Descargar CSV',
    presets: 'Plantillas',
    guide: 'Guía',
    delete: 'Eliminar',
    perMonthSuffix: '/ mes',

    equalExplanation: 'Modo de división igual (Alquiler total ÷ número de compañeros).',
    sizeExplanationTemplate: 'Área proporcional de la habitación ({sqft} pies² / {totalSqft} pies² totales, {pct}%).',
    customExplanationTemplate: 'Puntuación ponderada combinando tamaño ({sqft} pies²){perks}.',
    sqFtUnit: 'pies²',

    shareModalTitle: 'Compartir Resultados del Alquiler',
    shareModalSubtitle: 'Copia el enlace o el texto para el chat grupal',
    shareDirectLink: 'Enlace Directo para Compartir',
    copyLink: 'Copiar Enlace',
    copied: '¡Copiado!',
    shareTextLabel: 'Texto Formateado para WhatsApp / iMessage / Slack',
    copyTextSummary: 'Copiar Resumen',
    exportFile: 'Exportar archivo:',

    presetsModalTitle: 'Seleccionar Plantilla',
    presetsModalSubtitle: 'Plantillas predefinidas de vivienda',

    authWelcomeTitle: 'Bienvenido a RentDivider',
    authWelcomeSubtitle: 'Inicia sesión para guardar y gestionar tus cálculos.',
    continueWithGoogle: 'Continuar con Google',
    orContinueWith: 'O continuar con',
    emailAddress: 'Correo Electrónico',
    password: 'Contraseña',
    forgotPassword: '¿Olvidaste tu contraseña?',
    signIn: 'Iniciar Sesión',
    noAccountPrompt: '¿No tienes una cuenta?',
    hasAccountPrompt: '¿Ya tienes una cuenta?',
    rememberedPasswordPrompt: '¿Recordaste tu contraseña?',
    welcomeBackTitle: 'Bienvenido de nuevo',
    welcomeBackSubtitle: 'Inicia sesión para acceder a tus cálculos guardados.',
    createAccountTitle: 'Crear una cuenta',
    createAccountSubtitle: 'Guarda y comparte tus divisiones de alquiler.',
    createAccountBtn: 'Crear Cuenta',
    resetPasswordTitle: 'Restablecer Contraseña',
    resetPasswordSubtitle: 'Introduce tu correo para recibir un enlace de recuperación.',
    sendResetLinkBtn: 'Enviar Enlace',
    pleaseWait: 'Por favor espera...',
    closeModalAria: 'Cerrar ventana',

    preset3BedName: 'Piso de 3 Habitaciones (Principal + 2)',
    preset3BedDesc: 'Habitación principal con baño privado frente a dos habitaciones con baño compartido.',
    preset2BedName: 'Apartamento de 2 Habitaciones',
    preset2BedDesc: 'Dos habitaciones con distintas superficies.',

    summaryHeader: 'RESUMEN DEL ALQUILER',
    summaryMethodLabel: 'Método',
    summaryGrandTotalLabel: 'Total General',
    summaryBreakdownHeader: 'DESGLOSE POR COMPAÑERO:',
    summaryTotalMonthlyLabel: 'Total Mensual',
    summaryFooter: 'Calculado de forma justa en RentDivider (rentdivider.com)',
    defaultUtilElectric: 'Electricidad y Gas',
    defaultUtilWifi: 'Wi-Fi de Alta Velocidad',
    defaultUtilWater: 'Agua y Basura',
    csvRoommateCol: 'Nombre del Compañero',
    csvRoomCol: 'Habitación',
    csvRentShareCol: 'Parte del Alquiler',
    csvUtilShareCol: 'Parte de Servicios',
    csvTotalShareCol: 'Total',
    csvPctCol: 'Porcentaje',
    csvTotalRent: 'Alquiler Total',
    csvTotalUtil: 'Total Servicios',
    csvGrandTotal: 'Total General',
    pdfReportTitle: 'INFORME DE ALQUILER',
    pdfCalcResults: 'Resultados del Cálculo de Alquiler',
    pdfMethodLabel: 'Método',
    pdfRoommatesLabel: 'Compañeros',
    pdfSharedUtilitiesCard: 'SERVICIOS COMPARTIDOS',
    pdfGrandTotalCard: 'TOTAL GENERAL',
    pdfWeightedFactors: 'Factores Ponderados',
    pdfBreakdownTitle: 'Desglose por Compañero',
    pdfRoomHeader: 'Habitación',
    pdfSplitExplanation: 'Explicación del Reparto',
    pdfFooter: 'Calculado de forma justa con RentDivider (rentdivider.com) — Sin discusiones.',
    pdfFilename: 'INFORME-ALQUILER.pdf',

    footerTagline: 'Calculadora justa y sin discusiones para dividir el alquiler entre compañeros según habitación, ventajas y servicios.',
    footerColCalculator: 'Calculadora',
    footerColLegal: 'Legal',
    footerColCompany: 'Empresa',
    footerColLanguages: 'Idiomas',
    footerLinkCalculator: 'Calculadora de Alquiler',
    footerLinkFaq: 'Guía de Equidad y FAQ',
    footerLinkPrivacy: 'Política de Privacidad',
    footerLinkTerms: 'Términos de Servicio',
    footerLinkAbout: 'Sobre RentDivider',
    footerLinkContact: 'Soporte de Contacto',
    footerCopyright: 'RentDivider. Calculadora Gratuita de Alquiler para Compañeros.',
    footerZeroAds: 'Sin Anuncios',
    footerNoAccount: 'Sin Cuenta Requerida',
    footerFree: '100% Gratis',

    saveSuccess: '¡Cálculo guardado correctamente!',
    updateSuccess: '¡Cálculo actualizado correctamente!',
    saveError: 'Error al guardar el cálculo.',
  },

  fr: {
    pageTitle: 'Calculateur de Loyer – Colocation Équitable | RentDivider',
    pageDescription:
      'Calculez une répartition équitable du loyer en colocation selon la surface des chambres, la salle de bain privée, les équipements et les charges partagées. Gratuit avec export PDF et CSV.',
    heroEyebrow: 'Calculateur de Loyer',
    title: 'Calculateur de Loyer : Partagez le Loyer Équitablement',
    subtitle:
      'RentDivider est un calculateur gratuit pour colocataires qui répartit le loyer mensuel à parts égales, selon la surface des chambres ou via un score pondéré combinant taille et équipements privés (salle de bain, dressing, balcon, garage), tout en divisant les charges équitablement. Vous obtenez la part exacte de chacun avec lien partageable, export PDF et CSV.',

    navDashboard: 'Tableau de bord',
    navHistory: 'Historique',
    navProfile: 'Profil',
    navAbout: 'À propos',
    navFaq: 'FAQ',
    navContact: 'Contact',
    navPrivacy: 'Confidentialité',
    navTerms: 'Conditions',
    login: 'Connexion',
    signUp: 'Inscription',
    account: 'Compte',
    profileSettings: 'Paramètres du Profil',
    signOut: 'Déconnexion',
    selectLanguage: 'Choisir la langue',
    toggleTheme: 'Changer de thème clair/sombre',
    skipToMain: 'Aller au contenu principal',

    step1Label: 'Étape 1 sur 3 — Loyer & Colocataires',
    step2Label: 'Étape 2 sur 3 — Chambres & Équipements',
    step3Label: 'Étape 3 sur 3 — Charges Partagées',
    step1Title: 'Loyer & Colocataires',
    step2Title: 'Détails des Chambres & Équipements',
    step3Title: 'Charges & Factures Partagées',
    nextBtn: 'Suivant →',
    backBtn: '← Retour',
    skipEqualBtn: 'Ignorer — Part égale',
    skipUtilitiesBtn: 'Ignorer les charges',
    seeResultsBtn: 'Voir les Résultats →',
    editInputsBtn: '← Modifier les Données',

    propertyDetails: 'Détails du Loyer',
    propertyName: 'Nom du Logement',
    currency: 'Devise',
    totalMonthlyRent: 'Loyer Mensuel Total',
    numBedroomsLabel: 'Nb. de Chambres / Colocataires',
    bedroomsOption: '{n} Chambres',
    moreOption: 'Plus...',
    enterCustomNumber: 'Nombre personnalisé',
    roommateNamesLabel: 'Noms des Colocataires',
    bedroomNumber: 'Chambre #{n}',
    roommateNumber: 'Colocataire #{n}',
    roommateNamePlaceholder: 'Nom du colocataire',

    calcMethod: 'Méthode de Calcul',
    equalSplit: 'Part Égale',
    roomSize: 'Taille Chambre',
    advancedPerks: 'Avantages Évolués',
    equalSplitMode: 'Mode Part Égale',
    roomSizeMode: 'Mode Taille de Chambre',
    advancedPerksMode: 'Mode Avantages Évolués',
    roommatesAndRooms: 'Colocataires & Chambres',
    addRoommate: '+ Ajouter Colocataire',
    name: 'Nom',
    roomTitle: 'Nom de la Chambre',
    roomPlaceholder: 'Chambre',
    areaSqFt: 'Surface (Pieds²)',
    detailsAndPerks: 'Détails & Avantages',
    privatePerksLabel: 'Avantages Privés',
    roomFeatures: 'Équipements de la Chambre',
    privateBath: 'Salle de Bain Privée',
    walkInCloset: 'Dressing',
    privateBalcony: 'Balcon Privé',
    garageSpot: 'Place de Garage',
    customPerkPlaceholder: 'Avantage personnalisé',

    sharedUtilities: 'Charges Partagées',
    addUtility: '+ Ajouter Charge',
    utilityNamePlaceholder: 'Nom de la charge',
    removeUtilityAria: 'Supprimer la charge',

    rentUtilitiesTable: 'Tableau Loyer & Charges',
    rentBreakdown: 'Répartition du Loyer',
    baseRent: 'Loyer de Base',
    utilities: 'Charges',
    totalSplit: 'Total Réparti',
    distribution: 'Distribution',
    allocated100: '100% Attribué',
    cardsView: 'Cartes',
    tableView: 'Tableau',
    roommateCol: 'Colocataire',
    rentCol: 'Loyer',
    utilitiesCol: 'Charges',
    totalCol: 'Total',
    ofRentSuffix: 'du loyer',
    rentShort: 'Loyer',
    utilShort: 'Charg.',
    splitCalcNotes: 'Notes de Calcul',
    save: 'Enregistrer',
    saving: 'Enregistrement...',
    share: 'Partager',
    shareSplit: 'Partager',
    downloadPdf: 'Télécharger PDF',
    generatingPdf: 'Génération PDF...',
    downloadCsv: 'Télécharger CSV',
    presets: 'Modèles',
    guide: 'Guide',
    delete: 'Supprimer',
    perMonthSuffix: '/ mois',

    equalExplanation: 'Mode part égale (Loyer total ÷ nombre de colocataires).',
    sizeExplanationTemplate: 'Surface proportionnelle ({sqft} pieds² / {totalSqft} pieds² au total, {pct}%).',
    customExplanationTemplate: 'Score pondéré combinant surface ({sqft} pieds²){perks}.',
    sqFtUnit: 'pieds²',

    shareModalTitle: 'Partager la Répartition du Loyer',
    shareModalSubtitle: 'Copiez le lien ou le texte pour votre groupe',
    shareDirectLink: 'Lien Direct de Partage',
    copyLink: 'Copier le Lien',
    copied: 'Copié !',
    shareTextLabel: 'Texte Formaté WhatsApp / iMessage / Slack',
    copyTextSummary: 'Copier le Résumé',
    exportFile: 'Exporter le fichier :',

    presetsModalTitle: 'Choisir un Modèle',
    presetsModalSubtitle: 'Modèles de colocation pré-remplis',

    authWelcomeTitle: 'Bienvenue sur RentDivider',
    authWelcomeSubtitle: 'Connectez-vous pour enregistrer et gérer vos calculs.',
    continueWithGoogle: 'Continuer avec Google',
    orContinueWith: 'Ou continuer avec',
    emailAddress: 'Adresse E-mail',
    password: 'Mot de passe',
    forgotPassword: 'Mot de passe oublié ?',
    signIn: 'Se connecter',
    noAccountPrompt: 'Pas encore de compte ?',
    hasAccountPrompt: 'Vous avez déjà un compte ?',
    rememberedPasswordPrompt: 'Mot de passe retrouvé ?',
    welcomeBackTitle: 'Bon retour',
    welcomeBackSubtitle: 'Connectez-vous pour accéder à vos calculs enregistrés.',
    createAccountTitle: 'Créer un compte',
    createAccountSubtitle: 'Enregistrez et partagez vos répartitions de loyer.',
    createAccountBtn: 'Créer un compte',
    resetPasswordTitle: 'Réinitialiser le mot de passe',
    resetPasswordSubtitle: 'Entrez votre e-mail pour recevoir un lien de réinitialisation.',
    sendResetLinkBtn: 'Envoyer le lien',
    pleaseWait: 'Veuillez patienter...',
    closeModalAria: 'Fermer la fenêtre',

    preset3BedName: 'Appartement 3 Chambres (Suite + 2)',
    preset3BedDesc: 'Suite parentale avec salle de bain privée et deux chambres avec salle de bain partagée.',
    preset2BedName: 'Appartement 2 Chambres',
    preset2BedDesc: 'Deux chambres de surfaces différentes.',

    summaryHeader: 'RÉSUMÉ DU LOYER',
    summaryMethodLabel: 'Méthode',
    summaryGrandTotalLabel: 'Total Général',
    summaryBreakdownHeader: 'RÉPARTITION PAR COLOCATAIRE :',
    summaryTotalMonthlyLabel: 'Total Mensuel',
    summaryFooter: 'Calculé équitablement sur RentDivider (rentdivider.com)',
    defaultUtilElectric: 'Électricité & Gaz',
    defaultUtilWifi: 'Wi-Fi Haut Débit',
    defaultUtilWater: 'Eau & Ordures',
    csvRoommateCol: 'Nom du Colocataire',
    csvRoomCol: 'Chambre',
    csvRentShareCol: 'Part de Loyer',
    csvUtilShareCol: 'Part de Charges',
    csvTotalShareCol: 'Total',
    csvPctCol: 'Pourcentage',
    csvTotalRent: 'Loyer Total',
    csvTotalUtil: 'Total Charges',
    csvGrandTotal: 'Total Général',
    pdfReportTitle: 'RAPPORT DE RÉPARTITION',
    pdfCalcResults: 'Résultats du Calcul de Loyer',
    pdfMethodLabel: 'Méthode',
    pdfRoommatesLabel: 'Colocataires',
    pdfSharedUtilitiesCard: 'CHARGES PARTAGÉES',
    pdfGrandTotalCard: 'TOTAL GÉNÉRAL',
    pdfWeightedFactors: 'Facteurs Pondérés',
    pdfBreakdownTitle: 'Répartition par Colocataire',
    pdfRoomHeader: 'Chambre',
    pdfSplitExplanation: 'Explication du Calcul',
    pdfFooter: 'Calculé équitablement avec RentDivider (rentdivider.com) — Zéro conflit.',
    pdfFilename: 'RAPPORT-LOYER.pdf',

    footerTagline: 'Calculateur de loyer équitable et sans conflit selon la taille des chambres, les équipements privés et les charges.',
    footerColCalculator: 'Calculateur',
    footerColLegal: 'Légal',
    footerColCompany: 'Entreprise',
    footerColLanguages: 'Langues',
    footerLinkCalculator: 'Calculateur de Loyer',
    footerLinkFaq: 'Guide d’Équité & FAQ',
    footerLinkPrivacy: 'Politique de Confidentialité',
    footerLinkTerms: 'Conditions d’Utilisation',
    footerLinkAbout: 'À propos de RentDivider',
    footerLinkContact: 'Contacter le Support',
    footerCopyright: 'RentDivider. Calculateur Gratuit de Loyer en Colocation.',
    footerZeroAds: 'Zéro Pub',
    footerNoAccount: 'Sans Inscription',
    footerFree: '100% Gratuit',

    saveSuccess: 'Calcul enregistré avec succès !',
    updateSuccess: 'Calcul mis à jour avec succès !',
    saveError: 'Échec de l’enregistrement du calcul.',
  },

  de: {
    pageTitle: 'Mietrechner – Faire WG-Mietaufteilung | RentDivider',
    pageDescription:
      'Berechne eine faire Mietaufteilung für Mitbewohner nach Zimmergröße, eigenem Bad, Ausstattung und gemeinsamen Nebenkosten. Kostenlos mit PDF- und CSV-Export.',
    heroEyebrow: 'Mietrechner',
    title: 'Mietrechner: Miete Fair für WG & Mitbewohner Teilen',
    subtitle:
      'RentDivider ist ein kostenloser WG-Mietrechner, der die Monatsmiete gleichmäßig, nach Zimmerfläche oder über einen gewichteten Score aus Zimmergröße und privaten Extras (Bad, Schrank, Balkon, Garage) aufteilt, während Nebenkosten gleichmäßig geteilt werden. Du erhältst eine klare Übersicht pro Person inklusive teilbarem Link, PDF- und CSV-Export.',

    navDashboard: 'Dashboard',
    navHistory: 'Verlauf',
    navProfile: 'Profil',
    navAbout: 'Über uns',
    navFaq: 'FAQ',
    navContact: 'Kontakt',
    navPrivacy: 'Datenschutz',
    navTerms: 'Nutzungsbedingungen',
    login: 'Anmelden',
    signUp: 'Registrieren',
    account: 'Konto',
    profileSettings: 'Profileinstellungen',
    signOut: 'Abmelden',
    selectLanguage: 'Sprache wählen',
    toggleTheme: 'Helles/Dunkles Design wechseln',
    skipToMain: 'Zum Hauptinhalt springen',

    step1Label: 'Schritt 1 von 3 — Miete & Mitbewohner',
    step2Label: 'Schritt 2 von 3 — Zimmerdetails & Extras',
    step3Label: 'Schritt 3 von 3 — Gemeinsame Nebenkosten',
    step1Title: 'Miete & Mitbewohner',
    step2Title: 'Zimmerdetails & Ausstattung',
    step3Title: 'Gemeinsame Nebenkosten',
    nextBtn: 'Weiter →',
    backBtn: '← Zurück',
    skipEqualBtn: 'Überspringen — Gleiche Aufteilung',
    skipUtilitiesBtn: 'Nebenkosten überspringen',
    seeResultsBtn: 'Ergebnisse ansehen →',
    editInputsBtn: '← Eingaben bearbeiten',

    propertyDetails: 'Mietdetails',
    propertyName: 'Objektname',
    currency: 'Währung',
    totalMonthlyRent: 'Gesamtmiete Monatlich',
    numBedroomsLabel: 'Anzahl Zimmer / Mitbewohner',
    bedroomsOption: '{n} Zimmer',
    moreOption: 'Mehr...',
    enterCustomNumber: 'Eigene Anzahl eingeben',
    roommateNamesLabel: 'Namen der Mitbewohner',
    bedroomNumber: 'Zimmer #{n}',
    roommateNumber: 'Mitbewohner #{n}',
    roommateNamePlaceholder: 'Name des Mitbewohners',

    calcMethod: 'Berechnungsmethode',
    equalSplit: 'Gleiche Aufteilung',
    roomSize: 'Zimmergröße',
    advancedPerks: 'Erweiterte Extras',
    equalSplitMode: 'Modus Gleiche Aufteilung',
    roomSizeMode: 'Modus Zimmergröße',
    advancedPerksMode: 'Modus Erweiterte Extras',
    roommatesAndRooms: 'Mitbewohner & Zimmer',
    addRoommate: '+ Mitbewohner hinzufügen',
    name: 'Name',
    roomTitle: 'Zimmerbezeichnung',
    roomPlaceholder: 'Zimmer',
    areaSqFt: 'Fläche (Sq Ft)',
    detailsAndPerks: 'Details & Extras',
    privatePerksLabel: 'Private Extras',
    roomFeatures: 'Zimmerausstattung',
    privateBath: 'Eigenes Bad',
    walkInCloset: 'Begehbarer Schrank',
    privateBalcony: 'Eigener Balkon',
    garageSpot: 'Garagenstellplatz',
    customPerkPlaceholder: 'Individuelles Extra',

    sharedUtilities: 'Gemeinsame Nebenkosten',
    addUtility: '+ Nebenkosten hinzufügen',
    utilityNamePlaceholder: 'Name der Nebenkosten',
    removeUtilityAria: 'Nebenkosten entfernen',

    rentUtilitiesTable: 'Miet- & Nebenkostentabelle',
    rentBreakdown: 'Mietaufschlüsselung',
    baseRent: 'Kaltmiete',
    utilities: 'Nebenkosten',
    totalSplit: 'Gesamtaufteilung',
    distribution: 'Verteilung',
    allocated100: '100% Zugewiesen',
    cardsView: 'Karten',
    tableView: 'Tabelle',
    roommateCol: 'Mitbewohner',
    rentCol: 'Miete',
    utilitiesCol: 'Nebenkosten',
    totalCol: 'Gesamt',
    ofRentSuffix: 'der Miete',
    rentShort: 'Miete',
    utilShort: 'NK',
    splitCalcNotes: 'Berechnungshinweise',
    save: 'Speichern',
    saving: 'Speichern...',
    share: 'Teilen',
    shareSplit: 'Teilen',
    downloadPdf: 'PDF herunterladen',
    generatingPdf: 'PDF wird erstellt...',
    downloadCsv: 'CSV herunterladen',
    presets: 'Vorlagen',
    guide: 'Ratgeber',
    delete: 'Löschen',
    perMonthSuffix: '/ Monat',

    equalExplanation: 'Gleiche Aufteilung (Gesamtmiete ÷ Anzahl der Mitbewohner).',
    sizeExplanationTemplate: 'Proportionale Zimmerfläche ({sqft} sq ft / {totalSqft} sq ft gesamt, {pct}%).',
    customExplanationTemplate: 'Gewichteter Wert aus Zimmergröße ({sqft} sq ft){perks}.',
    sqFtUnit: 'sq ft',

    shareModalTitle: 'Mietaufteilung teilen',
    shareModalSubtitle: 'Link oder Text für den Gruppenchat kopieren',
    shareDirectLink: 'Direkter Link zum Teilen',
    copyLink: 'Link kopieren',
    copied: 'Kopiert!',
    shareTextLabel: 'Formatierter Text für WhatsApp / iMessage / Slack',
    copyTextSummary: 'Textzusammenfassung kopieren',
    exportFile: 'Datei exportieren:',

    presetsModalTitle: 'Vorlage auswählen',
    presetsModalSubtitle: 'Vorgefertigte Wohnungslayouts',

    authWelcomeTitle: 'Willkommen bei RentDivider',
    authWelcomeSubtitle: 'Melde dich an, um deine Berechnungen zu speichern.',
    continueWithGoogle: 'Mit Google fortfahren',
    orContinueWith: 'Oder fortfahren mit',
    emailAddress: 'E-Mail-Adresse',
    password: 'Passwort',
    forgotPassword: 'Passwort vergessen?',
    signIn: 'Anmelden',
    noAccountPrompt: 'Noch kein Konto?',
    hasAccountPrompt: 'Bereits ein Konto?',
    rememberedPasswordPrompt: 'Passwort wieder eingefallen?',
    welcomeBackTitle: 'Willkommen zurück',
    welcomeBackSubtitle: 'Melde dich an, um auf deine gespeicherten Berechnungen zuzugreifen.',
    createAccountTitle: 'Konto erstellen',
    createAccountSubtitle: 'Speichere und teile deine WG-Mietaufteilungen.',
    createAccountBtn: 'Konto erstellen',
    resetPasswordTitle: 'Passwort zurücksetzen',
    resetPasswordSubtitle: 'Gib deine E-Mail-Adresse ein, um einen Link zum Zurücksetzen zu erhalten.',
    sendResetLinkBtn: 'Link senden',
    pleaseWait: 'Bitte warten...',
    closeModalAria: 'Fenster schließen',

    preset3BedName: '3-Zimmer-Wohnung (Hauptzimmer + 2)',
    preset3BedDesc: 'Hauptschlafzimmer mit eigenem Bad gegen zwei Gästezimmer mit Gemeinschaftsbad.',
    preset2BedName: '2-Zimmer-Wohnung',
    preset2BedDesc: 'Zwei Schlafzimmer mit unterschiedlichen Größen.',

    summaryHeader: 'MIETAUFTEILUNG ZUSAMMENFASSUNG',
    summaryMethodLabel: 'Methode',
    summaryGrandTotalLabel: 'Gesamtsumme',
    summaryBreakdownHeader: 'AUFTEILUNG PRO MITBEWOHNER:',
    summaryTotalMonthlyLabel: 'Monatlich Gesamt',
    summaryFooter: 'Fair berechnet mit RentDivider (rentdivider.com)',
    defaultUtilElectric: 'Strom & Gas',
    defaultUtilWifi: 'Highspeed-WLAN',
    defaultUtilWater: 'Wasser & Müll',
    csvRoommateCol: 'Mitbewohner',
    csvRoomCol: 'Zimmer',
    csvRentShareCol: 'Mietanteil',
    csvUtilShareCol: 'Nebenkostenanteil',
    csvTotalShareCol: 'Gesamtanteil',
    csvPctCol: 'Prozentanteil',
    csvTotalRent: 'Gesamtmiete',
    csvTotalUtil: 'Gesamte Nebenkosten',
    csvGrandTotal: 'Gesamtsumme',
    pdfReportTitle: 'MIETAUFTEILUNGS-BERICHT',
    pdfCalcResults: 'Ergebnisse der Mietberechnung',
    pdfMethodLabel: 'Methode',
    pdfRoommatesLabel: 'Mitbewohner',
    pdfSharedUtilitiesCard: 'NEBENKOSTEN',
    pdfGrandTotalCard: 'GESAMTSUMME',
    pdfWeightedFactors: 'Gewichtete Faktoren',
    pdfBreakdownTitle: 'Aufteilung pro Mitbewohner',
    pdfRoomHeader: 'Zimmer',
    pdfSplitExplanation: 'Berechnungserklärung',
    pdfFooter: 'Fair berechnet mit RentDivider (rentdivider.com) — Streitfreie Aufteilung.',
    pdfFilename: 'MIETAUFTEILUNG-BERICHT.pdf',

    footerTagline: 'Fairer Mietrechner für WGs und Mitbewohner nach Zimmergröße, privaten Extras und Nebenkosten.',
    footerColCalculator: 'Rechner',
    footerColLegal: 'Rechtliches',
    footerColCompany: 'Unternehmen',
    footerColLanguages: 'Sprachen',
    footerLinkCalculator: 'Mietrechner',
    footerLinkFaq: 'Fairness-Guide & FAQ',
    footerLinkPrivacy: 'Datenschutz',
    footerLinkTerms: 'Nutzungsbedingungen',
    footerLinkAbout: 'Über RentDivider',
    footerLinkContact: 'Support kontaktieren',
    footerCopyright: 'RentDivider. Kostenloser Online-Mietrechner für Mitbewohner.',
    footerZeroAds: 'Keine Werbung',
    footerNoAccount: 'Kein Konto nötig',
    footerFree: '100% Kostenlos',

    saveSuccess: 'Berechnung erfolgreich gespeichert!',
    updateSuccess: 'Berechnung erfolgreich aktualisiert!',
    saveError: 'Fehler beim Speichern der Berechnung.',
  },

  hi: {
    pageTitle: 'किराया कैलकुलेटर – निष्पक्ष रूममेट किराया | RentDivider',
    pageDescription:
      'कमरे के आकार, निजी बाथरूम, सुविधाओं और साझा खर्चों के आधार पर रूममेट्स के लिए सही किराया विभाजन निकालें। PDF और CSV एक्सपोर्ट के साथ मुफ्त कैलकुलेटर।',
    heroEyebrow: 'किराया विभाजन कैलकुलेटर',
    title: 'किराया कैलकुलेटर: रूममेट्स के बीच सही किराया बांटें',
    subtitle:
      'RentDivider एक मुफ्त रूममेट किराया कैलकुलेटर है जो मासिक किराए को बराबर, कमरे के क्षेत्रफल के अनुपात में, या कमरे के आकार और निजी सुविधाओं (बाथरूम, अलमारी, बाल्कनी, गैराज) के भारित स्कोर से बांटता है, जबकि साझा खर्चे बराबर बांटे जाते हैं। आपको शेयर लिंक, PDF और CSV एक्सपोर्ट के साथ पूरा विवरण मिलता है।',

    navDashboard: 'डैशबोर्ड',
    navHistory: 'इतिहास',
    navProfile: 'प्रोफ़ाइल',
    navAbout: 'हमारे बारे में',
    navFaq: 'सवाल-जवाब',
    navContact: 'संपर्क करें',
    navPrivacy: 'गोपनीयता नीति',
    navTerms: 'नियम और शर्तें',
    login: 'लॉगिन',
    signUp: 'साइन अप',
    account: 'खाता',
    profileSettings: 'प्रोफ़ाइल सेटिंग्स',
    signOut: 'लॉग आउट',
    selectLanguage: 'भाषा चुनें',
    toggleTheme: 'लाइट/डार्क मोड बदलें',
    skipToMain: 'मुख्य सामग्री पर जाएं',

    step1Label: 'चरण 1 / 3 — किराया और रूममेट्स',
    step2Label: 'चरण 2 / 3 — कमरे का विवरण और सुविधाएं',
    step3Label: 'चरण 3 / 3 — साझा बिल और खर्चे',
    step1Title: 'किराया और रूममेट्स',
    step2Title: 'कमरे का विवरण और सुविधाएं',
    step3Title: 'साझा बिल और उपयोगिता खर्चे',
    nextBtn: 'आगे बढ़ें →',
    backBtn: '← पीछे',
    skipEqualBtn: 'छोड़ें — बराबर बांटें',
    skipUtilitiesBtn: 'खर्चे छोड़ें',
    seeResultsBtn: 'परिणाम देखें →',
    editInputsBtn: '← विवरण संपादित करें',

    propertyDetails: 'किराया विवरण',
    propertyName: 'संपत्ति का नाम',
    currency: 'मुद्रा',
    totalMonthlyRent: 'कुल मासिक किराया',
    numBedroomsLabel: 'कमरों / रूममेट्स की संख्या',
    bedroomsOption: '{n} कमरे',
    moreOption: 'अधिक...',
    enterCustomNumber: 'कस्टम संख्या दर्ज करें',
    roommateNamesLabel: 'रूममेट्स के नाम',
    bedroomNumber: 'कमरा #{n}',
    roommateNumber: 'रूममेट #{n}',
    roommateNamePlaceholder: 'रूममेट का नाम',

    calcMethod: 'गणना की विधि',
    equalSplit: 'बराबर बांटें',
    roomSize: 'कमरे का आकार',
    advancedPerks: 'विशेष सुविधाएं',
    equalSplitMode: 'बराबर विभाजन मोड',
    roomSizeMode: 'कमरा आकार मोड',
    advancedPerksMode: 'विशेष सुविधाएं मोड',
    roommatesAndRooms: 'रूममेट और कमरे',
    addRoommate: '+ रूममेट जोड़ें',
    name: 'नाम',
    roomTitle: 'कमरे का नाम',
    roomPlaceholder: 'कमरा',
    areaSqFt: 'क्षेत्रफल (वर्ग फीट)',
    detailsAndPerks: 'विवरण और सुविधाएं',
    privatePerksLabel: 'निजी सुविधाएं',
    roomFeatures: 'कमरे की सुविधाएं',
    privateBath: 'निजी बाथरूम',
    walkInCloset: 'बड़ा अलमारी',
    privateBalcony: 'निजी बाल्कनी',
    garageSpot: 'गैराज पार्किंग',
    customPerkPlaceholder: 'विशेष सुविधा (उदा. बढ़िया दृश्य)',

    sharedUtilities: 'साझा बिजली/पानी/वाईफाई',
    addUtility: '+ खर्चा जोड़ें',
    utilityNamePlaceholder: 'खर्चे का नाम',
    removeUtilityAria: 'खर्चा हटाएं',

    rentUtilitiesTable: 'किराया और खर्चा तालिका',
    rentBreakdown: 'किराया विवरण',
    baseRent: 'मूल किराया',
    utilities: 'साझा खर्चे',
    totalSplit: 'कुल हिस्सा',
    distribution: 'विभाजन',
    allocated100: '100% आवंटित',
    cardsView: 'कार्ड्स',
    tableView: 'तालिका',
    roommateCol: 'रूममेट',
    rentCol: 'किराया',
    utilitiesCol: 'खर्चे',
    totalCol: 'कुल',
    ofRentSuffix: 'किराए का',
    rentShort: 'किराया',
    utilShort: 'खर्च',
    splitCalcNotes: 'गणना के नोट्स',
    save: 'सहेजें',
    saving: 'सहेजा जा रहा है...',
    share: 'शेयर करें',
    shareSplit: 'शेयर करें',
    downloadPdf: 'PDF डाउनलोड करें',
    generatingPdf: 'PDF बन रहा है...',
    downloadCsv: 'CSV डाउनलोड करें',
    presets: 'टैम्प्लेट',
    guide: 'गाइड',
    delete: 'हटाएं',
    perMonthSuffix: '/ माह',

    equalExplanation: 'बराबर विभाजन मोड (कुल किराया ÷ रूममेट्स की संख्या)।',
    sizeExplanationTemplate: 'कमरे के क्षेत्रफल के अनुपात में ({sqft} वर्ग फीट / कुल {totalSqft} वर्ग फीट, {pct}%)।',
    customExplanationTemplate: 'कमरे के आकार ({sqft} वर्ग फीट) और सुविधाओं का भारित स्कोर{perks}।',
    sqFtUnit: 'वर्ग फीट',

    shareModalTitle: 'किराया विभाजन परिणाम शेयर करें',
    shareModalSubtitle: 'ग्रुप चैट के लिए लिंक या टेक्स्ट कॉपी करें',
    shareDirectLink: 'सीधा शेयर करने योग्य लिंक',
    copyLink: 'लिंक कॉपी करें',
    copied: 'कॉपी हो गया!',
    shareTextLabel: 'WhatsApp / iMessage / Slack के लिए टेक्स्ट',
    copyTextSummary: 'टेक्स्ट सारांश कॉपी करें',
    exportFile: 'फ़ाइल निर्यात करें:',

    presetsModalTitle: 'टैम्प्लेट चुनें',
    presetsModalSubtitle: 'पहले से बने घर के लेआउट टैम्प्लेट',

    authWelcomeTitle: 'RentDivider में आपका स्वागत है',
    authWelcomeSubtitle: 'अपनी गणनाएं सहेजने और प्रबंधित करने के लिए साइन इन करें।',
    continueWithGoogle: 'Google के साथ जारी रखें',
    orContinueWith: 'या इसके साथ जारी रखें',
    emailAddress: 'ईमेल पता',
    password: 'पासवर्ड',
    forgotPassword: 'पासवर्ड भूल गए?',
    signIn: 'साइन इन करें',
    noAccountPrompt: 'क्या आपका खाता नहीं है?',
    hasAccountPrompt: 'क्या आपका पहले से खाता है?',
    rememberedPasswordPrompt: 'पासवर्ड याद आ गया?',
    welcomeBackTitle: 'वापसी पर स्वागत है',
    welcomeBackSubtitle: 'अपनी सहेजी गई गणनाएं देखने के लिए साइन इन करें।',
    createAccountTitle: 'खाता बनाएं',
    createAccountSubtitle: 'अपने रूममेट किराया विभाजन सहेजें और शेयर करें।',
    createAccountBtn: 'खाता बनाएं',
    resetPasswordTitle: 'पासवर्ड रीसेट करें',
    resetPasswordSubtitle: 'पासवर्ड रीसेट लिंक पाने के लिए अपना ईमेल दर्ज करें।',
    sendResetLinkBtn: 'रीसेट लिंक भेजें',
    pleaseWait: 'कृपया प्रतीक्षा करें...',
    closeModalAria: 'मॉडल बंद करें',

    preset3BedName: '3 बेडरूम फ्लैट (मास्टर + 2 गेस्ट)',
    preset3BedDesc: 'निजी बाथरूम वाला मास्टर बेडरूम और साझा बाथरूम वाले दो गेस्ट कमरे।',
    preset2BedName: '2 बेडरूम कॉन्डो',
    preset2BedDesc: 'अलग-अलग आकार के दो बेडरूम।',

    summaryHeader: 'किराया विभाजन सारांश',
    summaryMethodLabel: 'तरीका',
    summaryGrandTotalLabel: 'कुल योग',
    summaryBreakdownHeader: 'रूममेट विवरण:',
    summaryTotalMonthlyLabel: 'कुल मासिक',
    summaryFooter: 'RentDivider (rentdivider.com) द्वारा निष्पक्ष गणना',
    defaultUtilElectric: 'बिजली और गैस',
    defaultUtilWifi: 'हाई-स्पीड वाई-फाई',
    defaultUtilWater: 'पानी और कचरा',
    csvRoommateCol: 'रूममेट का नाम',
    csvRoomCol: 'कमरे का नाम',
    csvRentShareCol: 'किराया हिस्सा',
    csvUtilShareCol: 'खर्चा हिस्सा',
    csvTotalShareCol: 'कुल हिस्सा',
    csvPctCol: 'किराए का प्रतिशत',
    csvTotalRent: 'कुल किराया',
    csvTotalUtil: 'कुल खर्चे',
    csvGrandTotal: 'कुल योग',
    pdfReportTitle: 'किराया विभाजन रिपोर्ट',
    pdfCalcResults: 'किराया गणना परिणाम',
    pdfMethodLabel: 'तरीका',
    pdfRoommatesLabel: 'रूममेट्स',
    pdfSharedUtilitiesCard: 'साझा खर्चे',
    pdfGrandTotalCard: 'कुल योग',
    pdfWeightedFactors: 'भारित कारक',
    pdfBreakdownTitle: 'रूममेट हिस्सा विवरण',
    pdfRoomHeader: 'कमरा / बेडरूम',
    pdfSplitExplanation: 'विभाजन स्पष्टीकरण',
    pdfFooter: 'RentDivider (rentdivider.com) द्वारा निष्पक्ष गणना — बिना किसी विवाद के।',
    pdfFilename: 'KIRAYA-REPORT.pdf',

    footerTagline: 'कमरे के आकार, निजी सुविधाओं और साझा बिलों के आधार पर निष्पक्ष रूममेट किराया कैलकुलेटर।',
    footerColCalculator: 'कैलकुलेटर',
    footerColLegal: 'कानूनी',
    footerColCompany: 'कंपनी',
    footerColLanguages: 'भाषाएं',
    footerLinkCalculator: 'किराया कैलकुलेटर',
    footerLinkFaq: 'निष्पक्षता गाइड और FAQ',
    footerLinkPrivacy: 'गोपनीयता नीति',
    footerLinkTerms: 'सेवा की शर्तें',
    footerLinkAbout: 'RentDivider के बारे में',
    footerLinkContact: 'सहायता संपर्क',
    footerCopyright: 'RentDivider. मुफ्त ऑनलाइन रूममेट किराया कैलकुलेटर।',
    footerZeroAds: 'कोई विज्ञापन नहीं',
    footerNoAccount: 'खाते की आवश्यकता नहीं',
    footerFree: '100% मुफ्त',

    saveSuccess: 'गणना सफलतापूर्वक सहेजी गई!',
    updateSuccess: 'गणना सफलतापूर्वक अपडेट की गई!',
    saveError: 'गणना सहेजने में विफल।',
  },
};

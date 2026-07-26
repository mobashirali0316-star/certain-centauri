export type Language = 'en' | 'es' | 'fr' | 'de' | 'hi';

export interface Translations {
  title: string;
  subtitle: string;
  propertyDetails: string;
  propertyName: string;
  currency: string;
  totalMonthlyRent: string;
  calcMethod: string;
  equalSplit: string;
  roomSize: string;
  advancedPerks: string;
  roommatesAndRooms: string;
  addRoommate: string;
  name: string;
  roomTitle: string;
  areaSqFt: string;
  roomFeatures: string;
  privateBath: string;
  walkInCloset: string;
  privateBalcony: string;
  garageSpot: string;
  customPerkPlaceholder: string;
  sharedUtilities: string;
  addUtility: string;
  rentBreakdown: string;
  baseRent: string;
  utilities: string;
  totalSplit: string;
  distribution: string;
  cardsView: string;
  tableView: string;
  shareSplit: string;
  presets: string;
  guide: string;
  delete: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    title: "Split Rent Fairly.",
    subtitle: "Equal split by default for instant results. Precision room size & perk adjustments when needed.",
    propertyDetails: "Property & Rent Details",
    propertyName: "Property Name",
    currency: "Currency",
    totalMonthlyRent: "Total Monthly Rent",
    calcMethod: "Calculation Method",
    equalSplit: "Equal Split",
    roomSize: "Room Size",
    advancedPerks: "Advanced Perks",
    roommatesAndRooms: "Roommates & Rooms",
    addRoommate: "+ Add Roommate",
    name: "Name",
    roomTitle: "Room Title",
    areaSqFt: "Area (Sq Ft)",
    roomFeatures: "Room Features & Amenities",
    privateBath: "Private Bath",
    walkInCloset: "Walk-in Closet",
    privateBalcony: "Private Balcony",
    garageSpot: "Garage Spot",
    customPerkPlaceholder: "Custom perk (e.g. Corner View)",
    sharedUtilities: "Shared Utilities & Bills",
    addUtility: "+ Add Utility",
    rentBreakdown: "Rent Breakdown",
    baseRent: "Base Rent",
    utilities: "Utilities",
    totalSplit: "Total Split",
    distribution: "Distribution",
    cardsView: "Cards",
    tableView: "Table",
    shareSplit: "Share Split",
    presets: "Presets",
    guide: "Guide",
    delete: "Delete"
  },
  es: {
    title: "Divide el alquiler de forma justa.",
    subtitle: "División equitativa por defecto para resultados al instante. Ajuste de tamaño de habitación y servicios.",
    propertyDetails: "Detalles de la Propiedad",
    propertyName: "Nombre de la Propiedad",
    currency: "Moneda",
    totalMonthlyRent: "Alquiler Total Mensual",
    calcMethod: "Método de Cálculo",
    equalSplit: "División Igual",
    roomSize: "Tamaño Habitación",
    advancedPerks: "Ventajas Avanzadas",
    roommatesAndRooms: "Compañeros y Habitaciones",
    addRoommate: "+ Añadir Compañero",
    name: "Nombre",
    roomTitle: "Habitación",
    areaSqFt: "Área (Pies²)",
    roomFeatures: "Características de la Habitación",
    privateBath: "Baño Privado",
    walkInCloset: "Armario Vestidor",
    privateBalcony: "Balcón Privado",
    garageSpot: "Garaje",
    customPerkPlaceholder: "Ventaja personalizada (ej. Vista)",
    sharedUtilities: "Servicios Compartidos",
    addUtility: "+ Añadir Servicio",
    rentBreakdown: "Desglose del Alquiler",
    baseRent: "Alquiler Base",
    utilities: "Servicios",
    totalSplit: "Total Dividido",
    distribution: "Distribución",
    cardsView: "Tarjetas",
    tableView: "Tabla",
    shareSplit: "Compartir",
    presets: "Plantillas",
    guide: "Guía",
    delete: "Eliminar"
  },
  fr: {
    title: "Divisez le loyer équitablement.",
    subtitle: "Division égale par défaut pour des résultats instantanés. Ajustement sur mesure pour la taille des chambres.",
    propertyDetails: "Détails du Logement",
    propertyName: "Nom du Logement",
    currency: "Devise",
    totalMonthlyRent: "Loyer Mensuel Total",
    calcMethod: "Méthode de Calcul",
    equalSplit: "Part Égale",
    roomSize: "Taille Chambre",
    advancedPerks: "Avantages Évolués",
    roommatesAndRooms: "Colocataires & Chambres",
    addRoommate: "+ Ajouter Colocataire",
    name: "Nom",
    roomTitle: "Nom Chambre",
    areaSqFt: "Surface (Pieds²)",
    roomFeatures: "Équipements de la Chambre",
    privateBath: "Salle de Bain Privée",
    walkInCloset: "Dressing",
    privateBalcony: "Balcon Privé",
    garageSpot: "Place de Garage",
    customPerkPlaceholder: "Avantage personnalisé",
    sharedUtilities: "Charges Partagées",
    addUtility: "+ Ajouter Charge",
    rentBreakdown: "Répartition du Loyer",
    baseRent: "Loyer de Base",
    utilities: "Charges",
    totalSplit: "Total Réparti",
    distribution: "Distribution",
    cardsView: "Cartes",
    tableView: "Tableau",
    shareSplit: "Partager",
    presets: "Modèles",
    guide: "Guide",
    delete: "Supprimer"
  },
  de: {
    title: "Miete fair teilen.",
    subtitle: "Gleiche Aufteilung für sofortige Ergebnisse. Präzise Anpassung für Raumgröße & Extras.",
    propertyDetails: "Immobiliendetails",
    propertyName: "Objektname",
    currency: "Währung",
    totalMonthlyRent: "Gesamtmiete Monatlich",
    calcMethod: "Berechnungsmethode",
    equalSplit: "Gleiche Aufteilung",
    roomSize: "Zimmergröße",
    advancedPerks: "Erweiterte Extras",
    roommatesAndRooms: "Mitbewohner & Zimmer",
    addRoommate: "+ Mitbewohner Hinzufügen",
    name: "Name",
    roomTitle: "Zimmerbezeichnung",
    areaSqFt: "Fläche (Sq Ft)",
    roomFeatures: "Zimmerausstattung",
    privateBath: "Eigenes Bad",
    walkInCloset: "Begehbarer Schrank",
    privateBalcony: "Eigener Balkon",
    garageSpot: "Garagenstellplatz",
    customPerkPlaceholder: "Individuelles Extra",
    sharedUtilities: "Gemeinsame Nebenkosten",
    addUtility: "+ Nebenkosten Hinzufügen",
    rentBreakdown: "Mietaufschlüsselung",
    baseRent: "Kaltmiete",
    utilities: "Nebenkosten",
    totalSplit: "Gesamtaufteilung",
    distribution: "Verteilung",
    cardsView: "Karten",
    tableView: "Tabelle",
    shareSplit: "Teilen",
    presets: "Vorlagen",
    guide: "Ratgeber",
    delete: "Löschen"
  },
  hi: {
    title: "किराया सही तरीके से बांटें।",
    subtitle: "त्वरित परिणाम के लिए समान विभाजन। कमरा आकार और सुविधाओं का सटीक समायोजन।",
    propertyDetails: "संपत्ति विवरण",
    propertyName: "संपत्ति का नाम",
    currency: "मुद्रा",
    totalMonthlyRent: "कुल मासिक किराया",
    calcMethod: "गणना की विधि",
    equalSplit: "बराबर बांटें",
    roomSize: "कमरे का आकार",
    advancedPerks: "विशेष सुविधाएं",
    roommatesAndRooms: "रूममेट और कमरे",
    addRoommate: "+ रूममेट जोड़ें",
    name: "नाम",
    roomTitle: "कमरे का नाम",
    areaSqFt: "क्षेत्रफल (वर्ग फीट)",
    roomFeatures: "कमरे की सुविधाएं",
    privateBath: "निजी बाथरूम",
    walkInCloset: "बड़ा अलमारी",
    privateBalcony: "निजी बाल्कनी",
    garageSpot: "गैराज पार्किंग",
    customPerkPlaceholder: "विशेष सुविधा (उदा. बढ़िया दृश्य)",
    sharedUtilities: "साझा बिजली/पानी/वाईफाई",
    addUtility: "+ खर्चा जोड़ें",
    rentBreakdown: "किराया विवरण",
    baseRent: "मूल किराया",
    utilities: "साझा खर्चे",
    totalSplit: "कुल हिस्सा",
    distribution: "विभाजन",
    cardsView: "कार्ड्स",
    tableView: "तालिका",
    shareSplit: "शेयर करें",
    presets: "टैम्प्लेट",
    guide: "गाइड",
    delete: "हटाएं"
  }
};

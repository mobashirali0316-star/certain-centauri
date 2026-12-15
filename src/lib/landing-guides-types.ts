import type { Language } from './i18n';
import type { WorkedExample } from './guide-data';

export type GuideSlug =
  | 'rent-split-by-room-size'
  | 'rent-split-by-amenities'
  | 'rent-and-utilities-split'
  | 'rent-split-by-income'
  | 'rent-split-for-couples';

export const GUIDE_SLUGS: GuideSlug[] = [
  'rent-split-by-room-size',
  'rent-split-by-amenities',
  'rent-and-utilities-split',
  'rent-split-by-income',
  'rent-split-for-couples',
];

export interface GuideLandingContent {
  slug: GuideSlug;
  metaTitle: string;
  metaDesc: string;
  breadcrumb: string;
  h1: string;
  directAnswer: string;
  unsupportedNotice?: string;
  formulaTitle: string;
  formulaCode: string;
  formulaNotes: string[];
  weightsRows?: { factor: string; weight: string; scoring: string }[];
  example: WorkedExample;
  whenToUseTitle: string;
  whenToUsePoints: string[];
  faqs: { question: string; answer: string }[];
}

export interface GuideLandingUi {
  homeLabel: string;
  formulaLabel: string;
  weightsTitle: string;
  exampleTitle: string;
  exampleHeaders: [string, string, string, string, string, string];
  faqEyebrow: string;
  faqHeading: string;
  faqSubtitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaBtn: string;
  relatedTitle: string;
  moreLinksTitle: string;
  linkAbout: string;
  linkFaq: string;
  linkContact: string;
}

export const GUIDE_LANDING_UI: Record<Language, GuideLandingUi> = {
  en: {
    homeLabel: 'Home',
    formulaLabel: 'Formula & Methodology',
    weightsTitle: 'Fixed Amenity Weights in RentDivider',
    exampleTitle: 'Worked Numerical Example',
    exampleHeaders: ['Roommate', 'Details', 'Base Rent', 'Utilities', 'Total', '% Share'],
    faqEyebrow: 'Guide FAQ',
    faqHeading: 'Frequently Asked Questions',
    faqSubtitle: 'Click any question below to expand the answer.',
    ctaTitle: 'Calculate Your Fair Rent Split Now',
    ctaSubtitle: 'Free roommate rent split calculator with instant shareable links, PDF, and CSV export.',
    ctaBtn: 'Open Rent Split Calculator →',
    relatedTitle: 'Other Rent Split Guides',
    moreLinksTitle: 'Helpful Resources',
    linkAbout: 'About RentDivider',
    linkFaq: 'Full Fairness Guide & FAQ',
    linkContact: 'Contact Support',
  },
  es: {
    homeLabel: 'Inicio',
    formulaLabel: 'Fórmula y Metodología',
    weightsTitle: 'Pesos Fijos en RentDivider',
    exampleTitle: 'Ejemplo Numérico Resuelto',
    exampleHeaders: ['Compañero', 'Detalles', 'Alquiler Base', 'Servicios', 'Total', '% Cuota'],
    faqEyebrow: 'Preguntas de la Guía',
    faqHeading: 'Preguntas Frecuentes',
    faqSubtitle: 'Haz clic en cualquier pregunta para ver la respuesta.',
    ctaTitle: 'Calcula Tu Reparto Justo Ahora',
    ctaSubtitle: 'Calculadora gratuita con enlaces compartibles y exportación a PDF y CSV.',
    ctaBtn: 'Abrir Calculadora de Alquiler →',
    relatedTitle: 'Otras Guías de Alquiler',
    moreLinksTitle: 'Recursos Útiles',
    linkAbout: 'Sobre RentDivider',
    linkFaq: 'Guía Completa y FAQ',
    linkContact: 'Contacto',
  },
  fr: {
    homeLabel: 'Accueil',
    formulaLabel: 'Formule & Méthodologie',
    weightsTitle: 'Pondérations Fixes dans RentDivider',
    exampleTitle: 'Exemple Chiffré Détaillé',
    exampleHeaders: ['Colocataire', 'Détails', 'Loyer de Base', 'Charges', 'Total', '% Part'],
    faqEyebrow: 'FAQ du Guide',
    faqHeading: 'Questions Fréquentes',
    faqSubtitle: 'Cliquez sur une question pour afficher la réponse.',
    ctaTitle: 'Calculez Votre Loyer Équitable Maintenant',
    ctaSubtitle: 'Calculateur gratuit avec lien partageable, export PDF et CSV.',
    ctaBtn: 'Ouvrir le Calculateur de Loyer →',
    relatedTitle: 'Autres Guides de Répartition',
    moreLinksTitle: 'Ressources Utiles',
    linkAbout: 'À propos de RentDivider',
    linkFaq: 'Guide Complet & FAQ',
    linkContact: 'Contact',
  },
  de: {
    homeLabel: 'Startseite',
    formulaLabel: 'Formel & Methodik',
    weightsTitle: 'Feste Gewichtungen in RentDivider',
    exampleTitle: 'Durchgerechnetes Beispiel',
    exampleHeaders: ['Mitbewohner', 'Details', 'Kaltmiete', 'Nebenkosten', 'Gesamt', '% Anteil'],
    faqEyebrow: 'Ratgeber-FAQ',
    faqHeading: 'Häufig Gestellte Fragen',
    faqSubtitle: 'Klicke auf eine Frage, um die Antwort anzuzeigen.',
    ctaTitle: 'Faire Mietaufteilung Jetzt Berechnen',
    ctaSubtitle: 'Kostenloser Mietrechner mit teilbarem Link, PDF- und CSV-Export.',
    ctaBtn: 'Mietrechner Öffnen →',
    relatedTitle: 'Weitere Miet-Ratgeber',
    moreLinksTitle: 'Hilfreiche Links',
    linkAbout: 'Über RentDivider',
    linkFaq: 'Fairness-Guide & FAQ',
    linkContact: 'Kontakt',
  },
  hi: {
    homeLabel: 'होम',
    formulaLabel: 'सूत्र और पद्धति',
    weightsTitle: 'RentDivider में निश्चित वेटेज',
    exampleTitle: 'हल किया गया संख्यात्मक उदाहरण',
    exampleHeaders: ['रूममेट', 'विवरण', 'मूल किराया', 'साझा खर्चे', 'कुल', '% हिस्सा'],
    faqEyebrow: 'गाइड FAQ',
    faqHeading: 'अक्सर पूछे जाने वाले सवाल',
    faqSubtitle: 'उत्तर देखने के लिए किसी भी प्रश्न पर क्लिक करें।',
    ctaTitle: 'अपना सही किराया विभाजन अभी निकालें',
    ctaSubtitle: 'शेयर लिंक, PDF और CSV एक्सपोर्ट के साथ मुफ्त रूममेट किराया कैलकुलेटर।',
    ctaBtn: 'किराया कैलकुलेटर खोलें →',
    relatedTitle: 'अन्य किराया विभाजन गाइड',
    moreLinksTitle: 'उपयोगी लिंक',
    linkAbout: 'RentDivider के बारे में',
    linkFaq: 'पूरी गाइड और FAQ',
    linkContact: 'संपर्क करें',
  },
};

import type { Language } from './i18n';

export interface ComparisonRow {
  method: string;
  formula: string;
  utilities: string;
  bestWhen: string;
}

export interface WorkedExampleRow {
  roommate: string;
  details: string;
  rent: string;
  utilities: string;
  total: string;
  share: string;
}

export interface WorkedExample {
  title: string;
  scenario: string;
  rows: WorkedExampleRow[];
}

export interface GuidePageData {
  eyebrow: string;
  heading: string;
  intro: string;
  comparisonTitle: string;
  comparisonHeaders: [string, string, string, string];
  comparisonRows: ComparisonRow[];
  methodologyTitle: string;
  methodologyIntro: string;
  formulas: { name: string; formula: string }[];
  weightsTitle: string;
  weightsRows: { factor: string; weight: string; scoring: string }[];
  roundingNote: string;
  examplesTitle: string;
  examplesIntro: string;
  exampleHeaders: [string, string, string, string, string, string];
  examples: WorkedExample[];
  alternativesTitle: string;
  alternativesNote: string;
  alternatives: { name: string; desc: string }[];
  linksTitle: string;
  linksTextBefore: string;
  linkAbout: string;
  linksTextMid: string;
  linkFaq: string;
  linksTextMid2: string;
  linkContact: string;
  linksTextAfter: string;
}

export const GUIDE_DATA: Record<Language, GuidePageData> = {
  en: {
    eyebrow: 'Roommate Rent Guide',
    heading: 'How RentDivider Calculates a Fair Rent Split',
    intro:
      'RentDivider uses transparent, deterministic math so roommates can compare equal, room-size, and amenity-weighted splits side by side before agreeing on monthly payments.',
    comparisonTitle: 'Rent Split Methods Compared',
    comparisonHeaders: ['Method', 'How Rent Is Calculated', 'Utilities', 'Best When'],
    comparisonRows: [
      {
        method: 'Equal Split',
        formula: 'Total Rent ÷ Number of Roommates',
        utilities: 'Divided equally',
        bestWhen: 'All bedrooms have similar size, natural light, and shared bathroom access.',
      },
      {
        method: 'Room-Size Split',
        formula: 'Total Rent × (Room Sq Ft ÷ Total Bedroom Sq Ft)',
        utilities: 'Divided equally',
        bestWhen: 'Rooms differ noticeably in square footage, but private amenities are similar.',
      },
      {
        method: 'Advanced Amenity-Based Split',
        formula: 'Total Rent × (Room Weighted Score ÷ Sum of Scores)',
        utilities: 'Divided equally',
        bestWhen: 'One or more rooms include a private bath, walk-in closet, balcony, or garage spot.',
      },
    ],
    methodologyTitle: 'Exact Calculation Methodology & Weights',
    methodologyIntro:
      'Below are the exact formulas and fixed weights implemented in the RentDivider calculator engine:',
    formulas: [
      { name: 'Equal Split', formula: 'Rent Share = Total Rent ÷ n' },
      { name: 'Room-Size Split', formula: 'Rent Share = Total Rent × (Room Sq Ft ÷ Sum of All Room Sq Ft)' },
      { name: 'Shared Utilities (All Modes)', formula: 'Utility Share = Sum of Active Utilities ÷ n' },
      {
        name: 'Advanced Weighted Score',
        formula:
          'Score = (SqFt ÷ Avg SqFt × 4.0) + (Bath × 2.5) + (Closet × 1.5) + (Balcony × 1.0) + (Garage × 1.0)',
      },
    ],
    weightsTitle: 'Fixed Factor Weights in Advanced Mode',
    weightsRows: [
      { factor: 'Room Size (vs. average sq ft)', weight: '40%', scoring: 'Room Sq Ft ÷ Average Room Sq Ft' },
      { factor: 'Private Bath', weight: '25%', scoring: '1.0 if included, 0.3 if shared/none' },
      { factor: 'Walk-in Closet', weight: '15%', scoring: '1.0 if included, 0.5 if standard/none' },
      { factor: 'Private Balcony', weight: '10%', scoring: '1.0 if included, 0.2 if none' },
      { factor: 'Garage Spot', weight: '10%', scoring: '1.0 if included, 0.3 if none' },
    ],
    roundingNote:
      'All shares are rounded to 2 decimal places, and any 1-cent rounding difference is reconciled on the last roommate so total rent and total utilities always match to the exact cent.',
    examplesTitle: 'Worked Numerical Examples',
    examplesIntro:
      'Every example below matches the exact output of the RentDivider calculator.',
    exampleHeaders: ['Roommate', 'Room & Perks', 'Base Rent', 'Utilities', 'Total', '% of Rent'],
    examples: [
      {
        title: 'Example 1: Equal Rent Split ($3,000/mo, 3 Roommates)',
        scenario: 'Total monthly rent is $3,000 with no shared utilities entered. Each person pays an equal one-third share.',
        rows: [
          { roommate: 'Roommate A', details: '200 sq ft', rent: '$1,000.00', utilities: '$0.00', total: '$1,000.00', share: '33.3%' },
          { roommate: 'Roommate B', details: '150 sq ft', rent: '$1,000.00', utilities: '$0.00', total: '$1,000.00', share: '33.3%' },
          { roommate: 'Roommate C', details: '150 sq ft', rent: '$1,000.00', utilities: '$0.00', total: '$1,000.00', share: '33.3%' },
        ],
      },
      {
        title: 'Example 2: Rent Split by Square Footage ($3,000/mo, 500 Total Sq Ft)',
        scenario: 'Three bedrooms measure 240, 160, and 100 sq ft (500 sq ft total) with no private amenity weighting.',
        rows: [
          { roommate: 'Roommate A', details: '240 sq ft (240 ÷ 500)', rent: '$1,440.00', utilities: '$0.00', total: '$1,440.00', share: '48.0%' },
          { roommate: 'Roommate B', details: '160 sq ft (160 ÷ 500)', rent: '$960.00', utilities: '$0.00', total: '$960.00', share: '32.0%' },
          { roommate: 'Roommate C', details: '100 sq ft (100 ÷ 500)', rent: '$600.00', utilities: '$0.00', total: '$600.00', share: '20.0%' },
        ],
      },
      {
        title: 'Example 3: Rent Split with Private Amenities ($3,600/mo, Weighted Mode)',
        scenario: 'Roommate A has a 240 sq ft master bedroom with a Private Bath and Walk-in Closet. Rooms B (160 sq ft) and C (140 sq ft) have no private perks (average = 180 sq ft).',
        rows: [
          { roommate: 'Roommate A', details: '240 sq ft, Private Bath, Walk-in Closet (score 9.8333)', rent: '$1,726.83', utilities: '$0.00', total: '$1,726.83', share: '48.0%' },
          { roommate: 'Roommate B', details: '160 sq ft, no private perks (score 5.5556)', rent: '$975.61', utilities: '$0.00', total: '$975.61', share: '27.1%' },
          { roommate: 'Roommate C', details: '140 sq ft, no private perks (score 5.1111)', rent: '$897.56', utilities: '$0.00', total: '$897.56', share: '24.9%' },
        ],
      },
      {
        title: 'Example 4: Rent + Shared Utility Costs ($3,000 Rent + $240 Utilities)',
        scenario: 'Using the 240 / 160 / 100 sq ft Room-Size split from Example 2 plus $240 in active utilities ($120 Electric & Gas, $80 Internet, $40 Water), utilities are split equally at $80.00 per person.',
        rows: [
          { roommate: 'Roommate A', details: '240 sq ft + 1/3 utilities', rent: '$1,440.00', utilities: '$80.00', total: '$1,520.00', share: '48.0%' },
          { roommate: 'Roommate B', details: '160 sq ft + 1/3 utilities', rent: '$960.00', utilities: '$80.00', total: '$1,040.00', share: '32.0%' },
          { roommate: 'Roommate C', details: '100 sq ft + 1/3 utilities', rent: '$600.00', utilities: '$80.00', total: '$680.00', share: '20.0%' },
        ],
      },
    ],
    alternativesTitle: 'Alternative Approaches (Not Built into the Calculator)',
    alternativesNote:
      'RentDivider focuses strictly on equal, room-size, and fixed-weight amenity calculations. The following approaches are not built into the interactive calculator, but roommates sometimes apply them manually:',
    alternatives: [
      {
        name: 'Income-Based Splitting',
        desc: 'Each person pays rent proportional to gross monthly income (for example, someone earning 60% of household income pays 60% of rent).',
      },
      {
        name: 'Couples Sharing One Bedroom',
        desc: 'When a couple shares a room, roommates often divide the room cost by bedroom value and split common-area/utility costs by total headcount.',
      },
      {
        name: 'Common-Area vs. Private-Space Allocation',
        desc: 'Households sometimes allocate 50% of rent equally for shared kitchen/living space and split the remaining 50% by bedroom size and perks.',
      },
    ],
    linksTitle: 'Learn More',
    linksTextBefore: 'Read about our methodology on the ',
    linkAbout: 'About RentDivider',
    linksTextMid: ' page, explore detailed math explanations in the ',
    linkFaq: 'Fairness Guide & FAQ',
    linksTextMid2: ', or send feedback via our ',
    linkContact: 'Contact Page',
    linksTextAfter: '.',
  },

  es: {
    eyebrow: 'Guía para Compañeros de Piso',
    heading: 'Cómo Calcula RentDivider un Reparto Justo del Alquiler',
    intro:
      'RentDivider utiliza fórmulas matemáticas transparentes para comparar divisiones a partes iguales, por superficie de habitación y por ventajas privadas antes de acordar el pago mensual.',
    comparisonTitle: 'Comparativa de Métodos de Reparto',
    comparisonHeaders: ['Método', 'Cómo se Calcula el Alquiler', 'Servicios', 'Cuándo Conviene'],
    comparisonRows: [
      {
        method: 'División Igual',
        formula: 'Alquiler Total ÷ Número de Compañeros',
        utilities: 'Partes iguales',
        bestWhen: 'Todas las habitaciones tienen tamaño similar y baño compartido.',
      },
      {
        method: 'Tamaño de Habitación',
        formula: 'Alquiler Total × (Superficie Habitación ÷ Superficie Total)',
        utilities: 'Partes iguales',
        bestWhen: 'Los dormitorios varían en tamaño pero no tienen grandes extras privados.',
      },
      {
        method: 'Ventajas Avanzadas',
        formula: 'Alquiler Total × (Puntuación Habitación ÷ Suma de Puntuaciones)',
        utilities: 'Partes iguales',
        bestWhen: 'Alguna habitación incluye baño privado, vestidor, balcón o garaje.',
      },
    ],
    methodologyTitle: 'Metodología Exacta y Pesos Fijos',
    methodologyIntro:
      'Estas son las fórmulas exactas y los pesos fijos del motor de cálculo de RentDivider:',
    formulas: [
      { name: 'División Igual', formula: 'Alquiler = Alquiler Total ÷ n' },
      { name: 'Por Tamaño', formula: 'Alquiler = Alquiler Total × (Superficie ÷ Superficie Total)' },
      { name: 'Servicios Compartidos (Todos los Modos)', formula: 'Servicios = Suma de Servicios Activos ÷ n' },
      {
        name: 'Puntuación Ponderada',
        formula: 'Puntuación = (Sup ÷ Media × 4.0) + (Baño × 2.5) + (Vestidor × 1.5) + (Balcón × 1.0) + (Garaje × 1.0)',
      },
    ],
    weightsTitle: 'Pesos Fijos en Modo Ventajas Avanzadas',
    weightsRows: [
      { factor: 'Tamaño de Habitación (vs. media)', weight: '40%', scoring: 'Superficie ÷ Superficie Media' },
      { factor: 'Baño Privado', weight: '25%', scoring: '1.0 si tiene, 0.3 si no' },
      { factor: 'Vestidor', weight: '15%', scoring: '1.0 si tiene, 0.5 si no' },
      { factor: 'Balcón Privado', weight: '10%', scoring: '1.0 si tiene, 0.2 si no' },
      { factor: 'Plaza de Garaje', weight: '10%', scoring: '1.0 si tiene, 0.3 si no' },
    ],
    roundingNote:
      'Cada cuota se redondea a 2 decimales y cualquier diferencia de redondeo de 1 céntimo se ajusta en el último compañero para que la suma coincida exactamente.',
    examplesTitle: 'Ejemplos Numéricos Paso a Paso',
    examplesIntro: 'Todos los ejemplos coinciden exactamente con los resultados de la calculadora.',
    exampleHeaders: ['Compañero', 'Habitación y Ventajas', 'Alquiler Base', 'Servicios', 'Total', '% Alquiler'],
    examples: [
      {
        title: 'Ejemplo 1: División Igual ($3,000/mes, 3 Compañeros)',
        scenario: 'Alquiler mensual de $3,000 sin servicios añadidos. Cada persona paga un tercio.',
        rows: [
          { roommate: 'Compañero A', details: '200 pies²', rent: '$1,000.00', utilities: '$0.00', total: '$1,000.00', share: '33.3%' },
          { roommate: 'Compañero B', details: '150 pies²', rent: '$1,000.00', utilities: '$0.00', total: '$1,000.00', share: '33.3%' },
          { roommate: 'Compañero C', details: '150 pies²', rent: '$1,000.00', utilities: '$0.00', total: '$1,000.00', share: '33.3%' },
        ],
      },
      {
        title: 'Ejemplo 2: Reparto por Superficie ($3,000/mes, 500 Pies² Totales)',
        scenario: 'Tres habitaciones de 240, 160 y 100 pies² (500 pies² en total) sin ponderación de extras.',
        rows: [
          { roommate: 'Compañero A', details: '240 pies² (240 ÷ 500)', rent: '$1,440.00', utilities: '$0.00', total: '$1,440.00', share: '48.0%' },
          { roommate: 'Compañero B', details: '160 pies² (160 ÷ 500)', rent: '$960.00', utilities: '$0.00', total: '$960.00', share: '32.0%' },
          { roommate: 'Compañero C', details: '100 pies² (100 ÷ 500)', rent: '$600.00', utilities: '$0.00', total: '$600.00', share: '20.0%' },
        ],
      },
      {
        title: 'Ejemplo 3: Reparto con Ventajas Privadas ($3,600/mes, Modo Ponderado)',
        scenario: 'A tiene suite de 240 pies² con Baño Privado y Vestidor; B (160 pies²) y C (140 pies²) sin extras privados (media = 180 pies²).',
        rows: [
          { roommate: 'Compañero A', details: '240 pies², Baño Privado, Vestidor (9.8333)', rent: '$1,726.83', utilities: '$0.00', total: '$1,726.83', share: '48.0%' },
          { roommate: 'Compañero B', details: '160 pies², sin extras (5.5556)', rent: '$975.61', utilities: '$0.00', total: '$975.61', share: '27.1%' },
          { roommate: 'Compañero C', details: '140 pies², sin extras (5.1111)', rent: '$897.56', utilities: '$0.00', total: '$897.56', share: '24.9%' },
        ],
      },
      {
        title: 'Ejemplo 4: Alquiler + Servicios Compartidos ($3,000 Alquiler + $240 Servicios)',
        scenario: 'Con el reparto por superficie 240 / 160 / 100 pies² y $240 en servicios ($120 Luz/Gas, $80 Internet, $40 Agua), los servicios se dividen a $80.00 por persona.',
        rows: [
          { roommate: 'Compañero A', details: '240 pies² + 1/3 servicios', rent: '$1,440.00', utilities: '$80.00', total: '$1,520.00', share: '48.0%' },
          { roommate: 'Compañero B', details: '160 pies² + 1/3 servicios', rent: '$960.00', utilities: '$80.00', total: '$1,040.00', share: '32.0%' },
          { roommate: 'Compañero C', details: '100 pies² + 1/3 servicios', rent: '$600.00', utilities: '$80.00', total: '$680.00', share: '20.0%' },
        ],
      },
    ],
    alternativesTitle: 'Enfoques Alternativos (No Incluidos en la Calculadora)',
    alternativesNote:
      'RentDivider calcula exclusivamente repartos iguales, por superficie o con pesos fijos de ventajas. Los siguientes métodos no forman parte de la calculadora interactiva, aunque pueden aplicarse manualmente:',
    alternatives: [
      { name: 'Reparto por Ingresos', desc: 'Cada persona paga según su proporción de ingresos mensuales brutos.' },
      { name: 'Parejas Compartiendo Habitación', desc: 'La pareja divide el coste de su dormitorio y las zonas comunes o servicios se ajustan por número de ocupantes.' },
      { name: 'Zonas Comunes vs. Espacio Privado', desc: 'Se asigna un 50% del alquiler por igual a zonas comunes y el otro 50% según tamaño de habitación.' },
    ],
    linksTitle: 'Más Información',
    linksTextBefore: 'Consulta nuestra metodología en ',
    linkAbout: 'Sobre RentDivider',
    linksTextMid: ', explora más detalles matemáticos en ',
    linkFaq: 'Guía de Equidad y FAQ',
    linksTextMid2: ' o envíanos tus comentarios en ',
    linkContact: 'Contacto',
    linksTextAfter: '.',
  },

  fr: {
    eyebrow: 'Guide de Colocation',
    heading: 'Comment RentDivider Calcule une Répartition Équitable',
    intro:
      'RentDivider s’appuie sur des formules mathématiques transparentes pour comparer le partage égal, proportionnel à la surface et pondéré par les équipements privés.',
    comparisonTitle: 'Comparatif des Méthodes de Calcul',
    comparisonHeaders: ['Méthode', 'Calcul du Loyer', 'Charges', 'Quand l’Utiliser'],
    comparisonRows: [
      {
        method: 'Part Égale',
        formula: 'Loyer Total ÷ Nombre de Colocataires',
        utilities: 'Parts égales',
        bestWhen: 'Toutes les chambres ont une surface similaire avec salle de bain partagée.',
      },
      {
        method: 'Taille de Chambre',
        formula: 'Loyer Total × (Surface Chambre ÷ Surface Totale)',
        utilities: 'Parts égales',
        bestWhen: 'Les surfaces varient nettement mais les équipements privés sont comparables.',
      },
      {
        method: 'Avantages Évolués',
        formula: 'Loyer Total × (Score Chambre ÷ Somme des Scores)',
        utilities: 'Parts égales',
        bestWhen: 'Une chambre dispose d’une salle de bain privée, d’un dressing, d’un balcon ou d’un garage.',
      },
    ],
    methodologyTitle: 'Méthodologie Exacte & Pondérations Fixes',
    methodologyIntro:
      'Voici les formules exactes et pondérations fixes utilisées par le moteur de calcul RentDivider :',
    formulas: [
      { name: 'Part Égale', formula: 'Loyer = Loyer Total ÷ n' },
      { name: 'Taille de Chambre', formula: 'Loyer = Loyer Total × (Surface ÷ Surface Totale)' },
      { name: 'Charges Partagées (Tous Modes)', formula: 'Charges = Somme des Charges Actives ÷ n' },
      {
        name: 'Score Pondéré',
        formula: 'Score = (Surf ÷ Moy × 4,0) + (SDB × 2,5) + (Dressing × 1,5) + (Balcon × 1,0) + (Garage × 1,0)',
      },
    ],
    weightsTitle: 'Pondérations Fixes en Mode Avantages Évolués',
    weightsRows: [
      { factor: 'Surface de la Chambre (vs moyenne)', weight: '40%', scoring: 'Surface ÷ Surface Moyenne' },
      { factor: 'Salle de Bain Privée', weight: '25%', scoring: '1,0 si présente, 0,3 sinon' },
      { factor: 'Dressing', weight: '15%', scoring: '1,0 si présent, 0,5 sinon' },
      { factor: 'Balcon Privé', weight: '10%', scoring: '1,0 si présent, 0,2 sinon' },
      { factor: 'Place de Garage', weight: '10%', scoring: '1,0 si présente, 0,3 sinon' },
    ],
    roundingNote:
      'Chaque part est arrondie au centime et tout écart d’arrondi de 1 centime est reporté sur le dernier colocataire afin que le total reste exact.',
    examplesTitle: 'Exemples Chiffrés Détaillés',
    examplesIntro: 'Chaque exemple ci-dessous correspond exactement aux résultats du calculateur.',
    exampleHeaders: ['Colocataire', 'Chambre & Équipements', 'Loyer de Base', 'Charges', 'Total', '% Loyer'],
    examples: [
      {
        title: 'Exemple 1 : Part Égale (3 000 €/mois, 3 Colocataires)',
        scenario: 'Loyer total de 3 000 € sans charges partagées. Chacun paie un tiers.',
        rows: [
          { roommate: 'Colocataire A', details: '200 pieds²', rent: '€1,000.00', utilities: '€0.00', total: '€1,000.00', share: '33.3%' },
          { roommate: 'Colocataire B', details: '150 pieds²', rent: '€1,000.00', utilities: '€0.00', total: '€1,000.00', share: '33.3%' },
          { roommate: 'Colocataire C', details: '150 pieds²', rent: '€1,000.00', utilities: '€0.00', total: '€1,000.00', share: '33.3%' },
        ],
      },
      {
        title: 'Exemple 2 : Selon la Surface (3 000 €/mois, 500 Pieds² au Total)',
        scenario: 'Trois chambres de 240, 160 et 100 pieds² (500 pieds² au total) sans pondération d’équipements.',
        rows: [
          { roommate: 'Colocataire A', details: '240 pieds² (240 ÷ 500)', rent: '€1,440.00', utilities: '€0.00', total: '€1,440.00', share: '48.0%' },
          { roommate: 'Colocataire B', details: '160 pieds² (160 ÷ 500)', rent: '€960.00', utilities: '€0.00', total: '€960.00', share: '32.0%' },
          { roommate: 'Colocataire C', details: '100 pieds² (100 ÷ 500)', rent: '€600.00', utilities: '€0.00', total: '€600.00', share: '20.0%' },
        ],
      },
      {
        title: 'Exemple 3 : Avec Équipements Privés (3 600 €/mois, Mode Pondéré)',
        scenario: 'A occupe une suite de 240 pieds² avec Salle de Bain Privée et Dressing ; B (160 pieds²) et C (140 pieds²) sans avantage privé (moyenne = 180 pieds²).',
        rows: [
          { roommate: 'Colocataire A', details: '240 pieds², SDB Privée, Dressing (9.8333)', rent: '€1,726.83', utilities: '€0.00', total: '€1,726.83', share: '48.0%' },
          { roommate: 'Colocataire B', details: '160 pieds², sans avantage (5.5556)', rent: '€975.61', utilities: '€0.00', total: '€975.61', share: '27.1%' },
          { roommate: 'Colocataire C', details: '140 pieds², sans avantage (5.1111)', rent: '€897.56', utilities: '€0.00', total: '€897.56', share: '24.9%' },
        ],
      },
      {
        title: 'Exemple 4 : Loyer + Charges Partagées (3 000 € Loyer + 240 € Charges)',
        scenario: 'Avec la répartition 240 / 160 / 100 pieds² et 240 € de charges (120 € Élec/Gaz, 80 € Internet, 40 € Eau), les charges sont divisées par trois à 80,00 €.',
        rows: [
          { roommate: 'Colocataire A', details: '240 pieds² + 1/3 charges', rent: '€1,440.00', utilities: '€80.00', total: '€1,520.00', share: '48.0%' },
          { roommate: 'Colocataire B', details: '160 pieds² + 1/3 charges', rent: '€960.00', utilities: '€80.00', total: '€1,040.00', share: '32.0%' },
          { roommate: 'Colocataire C', details: '100 pieds² + 1/3 charges', rent: '€600.00', utilities: '€80.00', total: '€680.00', share: '20.0%' },
        ],
      },
    ],
    alternativesTitle: 'Approches Alternatives (Non Intégrées au Calculateur)',
    alternativesNote:
      'RentDivider traite uniquement les partages égaux, par surface ou à pondération fixe. Ces variantes ne sont pas intégrées à l’outil interactif mais peuvent être appliquées manuellement :',
    alternatives: [
      { name: 'Répartition Selon les Revenus', desc: 'Chaque colocataire paie proportionnellement à son revenu mensuel brut.' },
      { name: 'Couple Partageant une Chambre', desc: 'Le couple partage le coût de la chambre et les pièces communes ou charges sont ajustées au nombre d’occupants.' },
      { name: 'Espaces Communs vs. Espace Privé', desc: 'Une moitié du loyer est partagée à parts égales pour les pièces communes et l’autre moitié selon la surface des chambres.' },
    ],
    linksTitle: 'En Savoir Plus',
    linksTextBefore: 'Découvrez notre approche sur ',
    linkAbout: 'À propos de RentDivider',
    linksTextMid: ', consultez le détail des formules dans ',
    linkFaq: 'Guide d’Équité & FAQ',
    linksTextMid2: ' ou écrivez-nous via ',
    linkContact: 'Contact',
    linksTextAfter: '.',
  },

  de: {
    eyebrow: 'WG-Mietratgeber',
    heading: 'So Berechnet RentDivider eine Faire Mietaufteilung',
    intro:
      'RentDivider nutzt transparente Formeln, damit Mitbewohner gleiche, flächenbasierte und ausstattungsgewichtete Mietaufteilungen direkt vergleichen können.',
    comparisonTitle: 'Methoden im Vergleich',
    comparisonHeaders: ['Methode', 'Mietberechnung', 'Nebenkosten', 'Wann Geeignet'],
    comparisonRows: [
      {
        method: 'Gleiche Aufteilung',
        formula: 'Gesamtmiete ÷ Anzahl Mitbewohner',
        utilities: 'Gleichmäßig geteilt',
        bestWhen: 'Alle Zimmer sind ähnlich groß und nutzen dasselbe Bad.',
      },
      {
        method: 'Zimmergröße',
        formula: 'Gesamtmiete × (Zimmerfläche ÷ Gesamtfläche)',
        utilities: 'Gleichmäßig geteilt',
        bestWhen: 'Die Zimmer unterscheiden sich in der Fläche, haben aber ähnliche Extras.',
      },
      {
        method: 'Erweiterte Extras',
        formula: 'Gesamtmiete × (Zimmerscore ÷ Gesamtpunktzahl)',
        utilities: 'Gleichmäßig geteilt',
        bestWhen: 'Mindestens ein Zimmer bietet eigenes Bad, begehbaren Schrank, Balkon oder Garage.',
      },
    ],
    methodologyTitle: 'Exakte Berechnungsmethodik & Feste Gewichtung',
    methodologyIntro:
      'Diese exakten Formeln und festen Gewichtungen sind in RentDivider hinterlegt:',
    formulas: [
      { name: 'Gleiche Aufteilung', formula: 'Mietanteil = Gesamtmiete ÷ n' },
      { name: 'Nach Zimmergröße', formula: 'Mietanteil = Gesamtmiete × (Zimmerfläche ÷ Summe aller Zimmerflächen)' },
      { name: 'Nebenkosten (Alle Modi)', formula: 'Nebenkostenanteil = Summe aktiver Nebenkosten ÷ n' },
      {
        name: 'Gewichteter Zimmerscore',
        formula: 'Score = (Fläche ÷ Ø × 4,0) + (Bad × 2,5) + (Schrank × 1,5) + (Balkon × 1,0) + (Garage × 1,0)',
      },
    ],
    weightsTitle: 'Feste Gewichtungen im Modus Erweiterte Extras',
    weightsRows: [
      { factor: 'Zimmergröße (im Vergleich zum Ø)', weight: '40%', scoring: 'Zimmerfläche ÷ Ø-Fläche' },
      { factor: 'Eigenes Bad', weight: '25%', scoring: '1,0 falls vorhanden, sonst 0,3' },
      { factor: 'Begehbarer Schrank', weight: '15%', scoring: '1,0 falls vorhanden, sonst 0,5' },
      { factor: 'Eigener Balkon', weight: '10%', scoring: '1,0 falls vorhanden, sonst 0,2' },
      { factor: 'Garagenstellplatz', weight: '10%', scoring: '1,0 falls vorhanden, sonst 0,3' },
    ],
    roundingNote:
      'Alle Beträge werden auf 2 Nachkommastellen gerundet; eine eventuelle 1-Cent-Rundungsdifferenz wird beim letzten Mitbewohner ausgeglichen.',
    examplesTitle: 'Durchgerechnete Zahlenbeispiele',
    examplesIntro: 'Jedes Beispiel entspricht exakt der Ausgabe des RentDivider-Rechners.',
    exampleHeaders: ['Mitbewohner', 'Zimmer & Extras', 'Kaltmiete', 'Nebenkosten', 'Gesamt', '% Miete'],
    examples: [
      {
        title: 'Beispiel 1: Gleiche Aufteilung (3.000 €/Monat, 3 Mitbewohner)',
        scenario: '3.000 € Kaltmiete ohne Nebenkosten. Jede Person zahlt genau ein Drittel.',
        rows: [
          { roommate: 'Mitbewohner A', details: '200 sq ft', rent: '€1,000.00', utilities: '€0.00', total: '€1,000.00', share: '33.3%' },
          { roommate: 'Mitbewohner B', details: '150 sq ft', rent: '€1,000.00', utilities: '€0.00', total: '€1,000.00', share: '33.3%' },
          { roommate: 'Mitbewohner C', details: '150 sq ft', rent: '€1,000.00', utilities: '€0.00', total: '€1,000.00', share: '33.3%' },
        ],
      },
      {
        title: 'Beispiel 2: Nach Zimmergröße (3.000 €/Monat, 500 Sq Ft Gesamt)',
        scenario: 'Drei Zimmer mit 240, 160 und 100 sq ft (gesamt 500 sq ft) ohne Ausstattungsgewichtung.',
        rows: [
          { roommate: 'Mitbewohner A', details: '240 sq ft (240 ÷ 500)', rent: '€1,440.00', utilities: '€0.00', total: '€1,440.00', share: '48.0%' },
          { roommate: 'Mitbewohner B', details: '160 sq ft (160 ÷ 500)', rent: '€960.00', utilities: '€0.00', total: '€960.00', share: '32.0%' },
          { roommate: 'Mitbewohner C', details: '100 sq ft (100 ÷ 500)', rent: '€600.00', utilities: '€0.00', total: '€600.00', share: '20.0%' },
        ],
      },
      {
        title: 'Beispiel 3: Mit Privaten Extras (3.600 €/Monat, Gewichteter Modus)',
        scenario: 'A hat 240 sq ft mit Eigenem Bad und Begehbarem Schrank; B (160 sq ft) und C (140 sq ft) ohne Extras (Ø = 180 sq ft).',
        rows: [
          { roommate: 'Mitbewohner A', details: '240 sq ft, Eigenes Bad, Schrank (9.8333)', rent: '€1,726.83', utilities: '€0.00', total: '€1,726.83', share: '48.0%' },
          { roommate: 'Mitbewohner B', details: '160 sq ft, keine Extras (5.5556)', rent: '€975.61', utilities: '€0.00', total: '€975.61', share: '27.1%' },
          { roommate: 'Mitbewohner C', details: '140 sq ft, keine Extras (5.1111)', rent: '€897.56', utilities: '€0.00', total: '€897.56', share: '24.9%' },
        ],
      },
      {
        title: 'Beispiel 4: Miete + Gemeinsame Nebenkosten (3.000 € Miete + 240 € NK)',
        scenario: 'Bei der Flächenaufteilung 240 / 160 / 100 sq ft plus 240 € Nebenkosten (120 € Strom/Gas, 80 € WLAN, 40 € Wasser) zahlt jeder 80,00 € Nebenkosten.',
        rows: [
          { roommate: 'Mitbewohner A', details: '240 sq ft + 1/3 NK', rent: '€1,440.00', utilities: '€80.00', total: '€1,520.00', share: '48.0%' },
          { roommate: 'Mitbewohner B', details: '160 sq ft + 1/3 NK', rent: '€960.00', utilities: '€80.00', total: '€1,040.00', share: '32.0%' },
          { roommate: 'Mitbewohner C', details: '100 sq ft + 1/3 NK', rent: '€600.00', utilities: '€80.00', total: '€680.00', share: '20.0%' },
        ],
      },
    ],
    alternativesTitle: 'Alternative Ansätze (Nicht im Rechner Enthalten)',
    alternativesNote:
      'RentDivider berechnet ausschließlich gleiche, flächenbasierte und fest gewichtete Aufteilungen. Folgende Ansätze sind nicht im Rechner enthalten, werden aber teils manuell genutzt:',
    alternatives: [
      { name: 'Einkommensabhängige Aufteilung', desc: 'Jede Person zahlt anteilig nach ihrem monatlichen Bruttoeinkommen.' },
      { name: 'Paare in Einem Zimmer', desc: 'Das Paar teilt sich den Zimmerpreis, während Gemeinschaftsflächen und Nebenkosten nach Personenzahl angepasst werden.' },
      { name: 'Gemeinschafts- vs. Privatfläche', desc: '50 % der Miete werden gleichmäßig für Gemeinschaftsräume und 50 % nach Zimmergröße aufgeteilt.' },
    ],
    linksTitle: 'Mehr Erfahren',
    linksTextBefore: 'Mehr zu unserer Methodik findest du auf ',
    linkAbout: 'Über RentDivider',
    linksTextMid: ', detaillierte Formeln im ',
    linkFaq: 'Fairness-Guide & FAQ',
    linksTextMid2: ' oder über unsere ',
    linkContact: 'Kontaktseite',
    linksTextAfter: '.',
  },

  hi: {
    eyebrow: 'रूममेट किराया गाइड',
    heading: 'RentDivider सही किराया विभाजन कैसे निकालता है',
    intro:
      'RentDivider पारदर्शी गणित का उपयोग करता है ताकि रूममेट्स बराबर, कमरे के आकार और निजी सुविधाओं के आधार पर किराए की तुलना कर सकें।',
    comparisonTitle: 'किराया विभाजन के 3 तरीकों की तुलना',
    comparisonHeaders: ['तरीका', 'किराया गणना सूत्र', 'साझा खर्चे', 'कब उपयुक्त है'],
    comparisonRows: [
      {
        method: 'बराबर बांटें',
        formula: 'कुल किराया ÷ रूममेट्स की संख्या',
        utilities: 'बराबर विभाजन',
        bestWhen: 'सभी कमरे आकार में लगभग समान हों और बाथरूम साझा हो।',
      },
      {
        method: 'कमरे का आकार',
        formula: 'कुल किराया × (कमरा वर्ग फीट ÷ कुल वर्ग फीट)',
        utilities: 'बराबर विभाजन',
        bestWhen: 'कमरों का आकार अलग-अलग हो लेकिन निजी सुविधाएं समान हों।',
      },
      {
        method: 'विशेष सुविधाएं',
        formula: 'कुल किराया × (कमरे का स्कोर ÷ कुल स्कोर)',
        utilities: 'बराबर विभाजन',
        bestWhen: 'किसी कमरे में निजी बाथरूम, बड़ी अलमारी, बाल्कनी या गैराज पार्किंग हो।',
      },
    ],
    methodologyTitle: 'सटीक गणना पद्धति और निश्चित वेटेज',
    methodologyIntro:
      'RentDivider कैलकुलेटर इंजन में उपयोग किए जाने वाले सटीक सूत्र और निश्चित वेटेज नीचे दिए गए हैं:',
    formulas: [
      { name: 'बराबर बांटें', formula: 'किराया हिस्सा = कुल किराया ÷ n' },
      { name: 'कमरे का आकार', formula: 'किराया हिस्सा = कुल किराया × (कमरा वर्ग फीट ÷ सभी कमरों का कुल वर्ग फीट)' },
      { name: 'साझा खर्चे (सभी मोड)', formula: 'खर्चा हिस्सा = सक्रिय साझा खर्चे ÷ n' },
      {
        name: 'भारित स्कोर',
        formula: 'स्कोर = (वर्ग फीट ÷ औसत × 4.0) + (बाथरूम × 2.5) + (अलमारी × 1.5) + (बाल्कनी × 1.0) + (गैराज × 1.0)',
      },
    ],
    weightsTitle: 'विशेष सुविधा मोड में निश्चित वेटेज',
    weightsRows: [
      { factor: 'कमरे का आकार (औसत के मुकाबले)', weight: '40%', scoring: 'कमरा वर्ग फीट ÷ औसत वर्ग फीट' },
      { factor: 'निजी बाथरूम', weight: '25%', scoring: 'होने पर 1.0, अन्यथा 0.3' },
      { factor: 'बड़ा अलमारी (Walk-in Closet)', weight: '15%', scoring: 'होने पर 1.0, अन्यथा 0.5' },
      { factor: 'निजी बाल्कनी', weight: '10%', scoring: 'होने पर 1.0, अन्यथा 0.2' },
      { factor: 'गैराज पार्किंग', weight: '10%', scoring: 'होने पर 1.0, अन्यथा 0.3' },
    ],
    roundingNote:
      'सभी हिस्सों को 2 दशमलव स्थानों तक राउंड किया जाता है, और 1 पैसे/सेंट का कोई भी अंतर अंतिम रूममेट में समायोजित किया जाता है ताकि कुल राशि बिल्कुल सटीक रहे।',
    examplesTitle: 'हल किए गए संख्यात्मक उदाहरण',
    examplesIntro: 'नीचे दिया गया प्रत्येक उदाहरण RentDivider कैलकुलेटर के वास्तविक आउटपुट से मेल खाता है।',
    exampleHeaders: ['रूममेट', 'कमरा और सुविधाएं', 'मूल किराया', 'साझा खर्चे', 'कुल', 'किराए का %'],
    examples: [
      {
        title: 'उदाहरण 1: बराबर विभाजन (₹3,000/माह, 3 रूममेट्स)',
        scenario: 'बिना साझा खर्चों के ₹3,000 मासिक किराया। प्रत्येक व्यक्ति बराबर एक-तिहाई हिस्सा देता है।',
        rows: [
          { roommate: 'रूममेट A', details: '200 वर्ग फीट', rent: '₹1,000.00', utilities: '₹0.00', total: '₹1,000.00', share: '33.3%' },
          { roommate: 'रूममेट B', details: '150 वर्ग फीट', rent: '₹1,000.00', utilities: '₹0.00', total: '₹1,000.00', share: '33.3%' },
          { roommate: 'रूममेट C', details: '150 वर्ग फीट', rent: '₹1,000.00', utilities: '₹0.00', total: '₹1,000.00', share: '33.3%' },
        ],
      },
      {
        title: 'उदाहरण 2: वर्ग फीट के अनुसार (₹3,000/माह, कुल 500 वर्ग फीट)',
        scenario: 'तीन कमरे क्रमशः 240, 160 और 100 वर्ग फीट के हैं (कुल 500 वर्ग फीट), बिना किसी अतिरिक्त सुविधा वेटेज के।',
        rows: [
          { roommate: 'रूममेट A', details: '240 वर्ग फीट (240 ÷ 500)', rent: '₹1,440.00', utilities: '₹0.00', total: '₹1,440.00', share: '48.0%' },
          { roommate: 'रूममेट B', details: '160 वर्ग फीट (160 ÷ 500)', rent: '₹960.00', utilities: '₹0.00', total: '₹960.00', share: '32.0%' },
          { roommate: 'रूममेट C', details: '100 वर्ग फीट (100 ÷ 500)', rent: '₹600.00', utilities: '₹0.00', total: '₹600.00', share: '20.0%' },
        ],
      },
      {
        title: 'उदाहरण 3: निजी सुविधाओं के साथ (₹3,600/माह, भारित मोड)',
        scenario: 'रूममेट A के पास निजी बाथरूम और बड़ी अलमारी वाला 240 वर्ग फीट का कमरा है; B (160 वर्ग फीट) और C (140 वर्ग फीट) के पास कोई निजी सुविधा नहीं है (औसत = 180 वर्ग फीट)।',
        rows: [
          { roommate: 'रूममेट A', details: '240 वर्ग फीट, निजी बाथरूम, अलमारी (9.8333)', rent: '₹1,726.83', utilities: '₹0.00', total: '₹1,726.83', share: '48.0%' },
          { roommate: 'रूममेट B', details: '160 वर्ग फीट, बिना सुविधा (5.5556)', rent: '₹975.61', utilities: '₹0.00', total: '₹975.61', share: '27.1%' },
          { roommate: 'रूममेट C', details: '140 वर्ग फीट, बिना सुविधा (5.1111)', rent: '₹897.56', utilities: '₹0.00', total: '₹897.56', share: '24.9%' },
        ],
      },
      {
        title: 'उदाहरण 4: किराया + साझा खर्चे (₹3,000 किराया + ₹240 खर्चे)',
        scenario: '240 / 160 / 100 वर्ग फीट विभाजन के साथ ₹240 साझा खर्चे (₹120 बिजली-गैस, ₹80 इंटरनेट, ₹40 पानी) जोड़ने पर खर्चे ₹80.00 प्रति व्यक्ति बराबर बंटते हैं।',
        rows: [
          { roommate: 'रूममेट A', details: '240 वर्ग फीट + 1/3 खर्चे', rent: '₹1,440.00', utilities: '₹80.00', total: '₹1,520.00', share: '48.0%' },
          { roommate: 'रूममेट B', details: '160 वर्ग फीट + 1/3 खर्चे', rent: '₹960.00', utilities: '₹80.00', total: '₹1,040.00', share: '32.0%' },
          { roommate: 'रूममेट C', details: '100 वर्ग फीट + 1/3 खर्चे', rent: '₹600.00', utilities: '₹80.00', total: '₹680.00', share: '20.0%' },
        ],
      },
    ],
    alternativesTitle: 'अन्य वैकल्पिक तरीके (कैलकुलेटर में शामिल नहीं)',
    alternativesNote:
      'RentDivider केवल बराबर, कमरा-आकार और निश्चित-वेटेज सुविधा गणना करता है। नीचे दिए गए तरीके इंटरैक्टिव कैलकुलेटर में नहीं हैं, लेकिन कई घर इन्हें मैन्युअल रूप से अपनाते हैं:',
    alternatives: [
      { name: 'आय-आधारित विभाजन', desc: 'प्रत्येक व्यक्ति अपनी मासिक आय के अनुपात में किराया देता है।' },
      { name: 'एक कमरा साझा करने वाले कपल', desc: 'कपल अपने कमरे की कीमत आपस में बांटते हैं और साझा हॉल/खर्चों को कुल लोगों के हिसाब से बांटा जाता है।' },
      { name: 'साझा क्षेत्र बनाम निजी कमरा आवंटन', desc: 'किराए का 50% साझा रसोई/हॉल के लिए बराबर और शेष 50% कमरे के आकार से बांटा जाता है।' },
    ],
    linksTitle: 'और जानें',
    linksTextBefore: 'हमारी पद्धति के बारे में ',
    linkAbout: 'RentDivider के बारे में',
    linksTextMid: ' पृष्ठ पर पढ़ें, विस्तृत गणित ',
    linkFaq: 'निष्पक्षता गाइड और FAQ',
    linksTextMid2: ' में देखें, या ',
    linkContact: 'संपर्क पृष्ठ',
    linksTextAfter: ' के माध्यम से सुझाव भेजें।',
  },
};

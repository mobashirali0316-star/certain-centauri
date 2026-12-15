import type { Language } from './i18n';
import type { GuideLandingContent } from './landing-guides-types';

export const EDUCATIONAL_LANDING_GUIDES: Record<
  'rent-split-by-income' | 'rent-split-for-couples',
  Record<Language, GuideLandingContent>
> = {
  'rent-split-by-income': {
    en: {
      slug: 'rent-split-by-income',
      metaTitle: 'Rent Split by Income – Proportional Guide | RentDivider',
      metaDesc: 'Learn how income-based rent splitting works with formulas and worked examples. Note: interactive calculator currently supports room-based methods only.',
      breadcrumb: 'Rent Split by Income',
      h1: 'How to Split Rent Based on Income',
      directAnswer:
        'An income-based rent split assigns each person a share of monthly rent proportional to their gross (or net) monthly income: divide each person’s income by combined household income, then multiply by total rent.',
      unsupportedNotice:
        'Note: Income-based splitting is not currently supported in RentDivider’s interactive calculator, which focuses on equal, room-size, and amenity-based splits. This page provides the educational formula and example for manual use.',
      formulaTitle: 'Income-Proportional Formula',
      formulaCode: 'Person’s Rent = Total Monthly Rent × (Individual Income ÷ Combined Household Income)',
      formulaNotes: [
        'Use the same income basis for everyone—either gross pre-tax income or net take-home pay.',
        'Income splits are most common among partners or close friends with significant salary differences.',
        'Shared utilities can either be split equally or weighted by the same income percentage.',
      ],
      example: {
        title: 'Worked Example: $3,000/mo Rent ($6,000 + $4,000 Monthly Income)',
        scenario: 'Combined household income is $10,000/month ($6,000 + $4,000), so Partner A pays 60% and Partner B pays 40%.',
        rows: [
          { roommate: 'Person A', details: '$6,000/mo income (60%)', rent: '$1,800.00', utilities: '$0.00', total: '$1,800.00', share: '60.0%' },
          { roommate: 'Person B', details: '$4,000/mo income (40%)', rent: '$1,200.00', utilities: '$0.00', total: '$1,200.00', share: '40.0%' },
        ],
      },
      whenToUseTitle: 'When Roommates Choose Income-Based Splitting',
      whenToUsePoints: [
        'Partners or close friends want each person to spend the same percentage of their paycheck on housing.',
        'Both bedrooms are similar, or a couple shares one apartment and wants proportional affordability.',
        'If you prefer a neutral physical-space split instead, use RentDivider’s room-size or amenity calculator.',
      ],
      faqs: [
        {
          question: 'Does RentDivider’s interactive calculator support income-based splitting?',
          answer: 'Not currently. The interactive calculator supports Equal Split, Room-Size Split, and Advanced Perks (room size + private amenities). Use the formula above if you want to split by income manually.',
        },
        {
          question: 'Should income-based rent splits use gross or net income?',
          answer: 'Either works as long as everyone uses the same basis. Gross income is simpler to verify, while net take-home pay reflects actual monthly cash flow.',
        },
      ],
    },
    es: {
      slug: 'rent-split-by-income',
      metaTitle: 'Dividir Alquiler por Ingresos – Guía y Ejemplo | RentDivider',
      metaDesc: 'Aprende cómo funciona el reparto de alquiler proporcional a los ingresos con fórmula y ejemplo. Nota: la calculadora usa métodos basados en habitaciones.',
      breadcrumb: 'Alquiler por Ingresos',
      h1: 'Cómo Dividir el Alquiler según los Ingresos',
      directAnswer:
        'El reparto por ingresos asigna a cada persona una parte del alquiler mensual proporcional a sus ingresos: divide el salario de cada persona entre el ingreso total del hogar y multiplica por el alquiler mensual.',
      unsupportedNotice:
        'Nota: El reparto por ingresos no está disponible actualmente en la calculadora interactiva de RentDivider, que se centra en división igual, por tamaño y por ventajas de habitación. Esta guía explica la fórmula para cálculo manual.',
      formulaTitle: 'Fórmula Proporcional a los Ingresos',
      formulaCode: 'Alquiler = Alquiler Total × (Ingreso Individual ÷ Ingreso Total del Hogar)',
      formulaNotes: [
        'Aplica el mismo criterio para todos: ingresos brutos o ingresos netos.',
        'Es habitual entre parejas o amigos cercanos con diferencias salariales claras.',
        'Los gastos compartidos pueden repartirse por igual o según el mismo porcentaje de ingresos.',
      ],
      example: {
        title: 'Ejemplo Resuelto: $3,000/mes ($6,000 + $4,000 de Ingresos)',
        scenario: 'El ingreso combinado del hogar es de $10,000/mes, por lo que A paga el 60% y B el 40%.',
        rows: [
          { roommate: 'Persona A', details: '$6,000/mes (60%)', rent: '$1,800.00', utilities: '$0.00', total: '$1,800.00', share: '60.0%' },
          { roommate: 'Persona B', details: '$4,000/mes (40%)', rent: '$1,200.00', utilities: '$0.00', total: '$1,200.00', share: '40.0%' },
        ],
      },
      whenToUseTitle: 'Cuándo se Elige el Reparto por Ingresos',
      whenToUsePoints: [
        'Cuando parejas o amigos quieren destinar el mismo porcentaje de su sueldo al alquiler.',
        'Cuando las habitaciones son similares pero los salarios difieren bastante.',
        'Si prefieres un cálculo neutral basado en la vivienda, usa nuestra calculadora por tamaño o ventajas.',
      ],
      faqs: [
        {
          question: '¿Soporta la calculadora interactiva de RentDivider el cálculo por ingresos?',
          answer: 'Actualmente no. La calculadora soporta División Igual, Tamaño de Habitación y Ventajas Avanzadas. Puedes aplicar la fórmula de esta guía manualmente.',
        },
        {
          question: '¿Es mejor usar ingresos brutos o netos?',
          answer: 'Cualquiera es válido siempre que todos usen el mismo criterio.',
        },
      ],
    },
    fr: {
      slug: 'rent-split-by-income',
      metaTitle: 'Diviser le Loyer selon les Revenus – Guide | RentDivider',
      metaDesc: 'Découvrez la méthode de partage du loyer proportionnel aux revenus avec formule et exemple. Note : le calculateur utilise la surface et les équipements.',
      breadcrumb: 'Loyer par Revenus',
      h1: 'Comment Diviser le Loyer selon les Revenus',
      directAnswer:
        'Le partage selon les revenus attribue à chaque occupant une part du loyer proportionnelle à ses revenus mensuels : divisez le revenu individuel par le revenu total du foyer, puis multipliez par le loyer mensuel.',
      unsupportedNotice:
        'Remarque : La répartition selon les revenus n’est pas intégrée actuellement au calculateur interactif RentDivider, qui repose sur la part égale, la surface et les équipements. Cette page présente la formule à titre éducatif.',
      formulaTitle: 'Formule Proportionnelle aux Revenus',
      formulaCode: 'Loyer = Loyer Mensuel Total × (Revenu Individuel ÷ Revenu Total du Foyer)',
      formulaNotes: [
        'Utilisez la même base pour tous (revenu brut ou revenu net).',
        'Courant chez les couples ou amis proches ayant des écarts de salaire importants.',
        'Les charges peuvent être partagées à parts égales ou selon le même ratio.',
      ],
      example: {
        title: 'Exemple : Loyer de 3 000 € (Revenus 6 000 € + 4 000 €)',
        scenario: 'Le revenu total du foyer est de 10 000 €/mois : la personne A paie 60 % et B paie 40 %.',
        rows: [
          { roommate: 'Personne A', details: '6 000 €/mois (60 %)', rent: '€1,800.00', utilities: '€0.00', total: '€1,800.00', share: '60.0%' },
          { roommate: 'Personne B', details: '4 000 €/mois (40 %)', rent: '€1,200.00', utilities: '€0.00', total: '€1,200.00', share: '40.0%' },
        ],
      },
      whenToUseTitle: 'Quand Choisir le Partage selon les Revenus',
      whenToUsePoints: [
        'Lorsque deux partenaires veulent consacrer la même part de leur salaire au logement.',
        'Lorsque les chambres sont équivalentes mais les revenus très différents.',
        'Pour une approche neutre basée sur le logement, utilisez notre calculateur par surface ou équipements.',
      ],
      faqs: [
        {
          question: 'Le calculateur interactif RentDivider prend-il en charge les revenus ?',
          answer: 'Pas actuellement. Le calculateur gère la Part Égale, la Taille de Chambre et les Avantages Évolués.',
        },
        {
          question: 'Faut-il utiliser le revenu brut ou net ?',
          answer: 'Les deux fonctionnent tant que chaque occupant utilise la même référence.',
        },
      ],
    },
    de: {
      slug: 'rent-split-by-income',
      metaTitle: 'Miete nach Einkommen Teilen – Ratgeber | RentDivider',
      metaDesc: 'Erfahre, wie einkommensabhängige Mietaufteilung mit Formel und Beispiel funktioniert. Hinweis: Der Rechner nutzt raumbasierte Methoden.',
      breadcrumb: 'Miete nach Einkommen',
      h1: 'Miete nach Einkommen Aufteilen',
      directAnswer:
        'Bei einer einkommensabhängigen Mietaufteilung zahlt jede Person einen Anteil entsprechend ihrem Monatseinkommen: Teile das eigene Einkommen durch das Gesamteinkommen des Haushalts und multipliziere mit der Monatsmiete.',
      unsupportedNotice:
        'Hinweis: Eine einkommensabhängige Aufteilung wird im interaktiven RentDivider-Rechner derzeit nicht unterstützt (dieser nutzt gleiche, flächen- und ausstattungsbasierte Aufteilungen). Diese Seite erklärt die manuelle Formel.',
      formulaTitle: 'Einkommensproportionale Formel',
      formulaCode: 'Mietanteil = Gesamtmiete × (Eigenes Einkommen ÷ Gesamthaushaltseinkommen)',
      formulaNotes: [
        'Verwende für alle dieselbe Grundlage (entweder Brutto- oder Nettoeinkommen).',
        'Häufig bei Paaren oder engen Freunden mit deutlichen Gehaltsunterschieden.',
        'Nebenkosten werden meist weiterhin gleichmäßig aufgeteilt.',
      ],
      example: {
        title: 'Beispiel: 3.000 € Miete (6.000 € + 4.000 € Einkommen)',
        scenario: 'Das Gesamteinkommen beträgt 10.000 €/Monat; Person A trägt 60 % und Person B 40 %.',
        rows: [
          { roommate: 'Person A', details: '6.000 €/Monat (60 %)', rent: '€1,800.00', utilities: '€0.00', total: '€1,800.00', share: '60.0%' },
          { roommate: 'Person B', details: '4.000 €/Monat (40 %)', rent: '€1,200.00', utilities: '€0.00', total: '€1,200.00', share: '40.0%' },
        ],
      },
      whenToUseTitle: 'Wann Einkommensaufteilung Genutzt Wird',
      whenToUsePoints: [
        'Wenn Partner denselben Prozentsatz ihres Gehalts für Miete aufwenden möchten.',
        'Wenn die Zimmer gleichwertig sind, aber die Einkommen stark variieren.',
        'Für eine neutrale raumbasierte Aufteilung nutze unseren Zimmergrößen- oder Ausstattungsrechner.',
      ],
      faqs: [
        {
          question: 'Unterstützt der interaktive RentDivider-Rechner Einkommenswerte?',
          answer: 'Derzeit nicht. Der Rechner unterstützt Gleiche Aufteilung, Zimmergröße und Erweiterte Extras.',
        },
        {
          question: 'Brutto- oder Nettoeinkommen verwenden?',
          answer: 'Beides ist möglich, solange alle Beteiligten dieselbe Bezugsgröße nutzen.',
        },
      ],
    },
    hi: {
      slug: 'rent-split-by-income',
      metaTitle: 'आय के अनुसार किराया विभाजन – गाइड और उदाहरण | RentDivider',
      metaDesc: 'जानें कि मासिक आय के अनुपात में किराया कैसे बांटा जाता है। नोट: इंटरैक्टिव कैलकुलेटर वर्तमान में कमरे-आधारित तरीकों का समर्थन करता है।',
      breadcrumb: 'आय के अनुसार किराया',
      h1: 'आय (Income) के आधार पर किराया कैसे बांटें',
      directAnswer:
        'आय-आधारित किराया विभाजन में प्रत्येक व्यक्ति अपनी मासिक आय के अनुपात में किराया देता है: अपनी आय को घर की कुल आय से भाग दें और कुल मासिक किराए से गुणा करें।',
      unsupportedNotice:
        'नोट: आय-आधारित विभाजन वर्तमान में RentDivider के इंटरैक्टिव कैलकुलेटर में उपलब्ध नहीं है (कैलकुलेटर बराबर, कमरा-आकार और सुविधा-आधारित तरीकों का समर्थन करता है)। यह पृष्ठ केवल शैक्षिक जानकारी और मैन्युअल गणना के लिए है।',
      formulaTitle: 'आय-आनुपातिक सूत्र',
      formulaCode: 'व्यक्ति का किराया = कुल किराया × (व्यक्तिगत आय ÷ कुल घरेलू आय)',
      formulaNotes: [
        'सभी के लिए एक ही आधार चुनें—सकल (Gross) या शुद्ध (Net) मासिक आय।',
        'यह तरीका पार्टनर्स या करीबी दोस्तों के बीच अधिक प्रचलित है जहाँ आय में बड़ा अंतर हो।',
        'साझा बिल बराबर या इसी आय अनुपात में बांटे जा सकते हैं।',
      ],
      example: {
        title: 'उदाहरण: ₹3,000 किराया (₹6,000 + ₹4,000 मासिक आय)',
        scenario: 'कुल घरेलू आय ₹10,000/माह है, इसलिए व्यक्ति A 60% और व्यक्ति B 40% भुगतान करता है।',
        rows: [
          { roommate: 'व्यक्ति A', details: '₹6,000/माह आय (60%)', rent: '₹1,800.00', utilities: '₹0.00', total: '₹1,800.00', share: '60.0%' },
          { roommate: 'व्यक्ति B', details: '₹4,000/माह आय (40%)', rent: '₹1,200.00', utilities: '₹0.00', total: '₹1,200.00', share: '40.0%' },
        ],
      },
      whenToUseTitle: 'आय-आधारित विभाजन कब अपनाया जाता है',
      whenToUsePoints: [
        'जब पार्टनर्स चाहते हैं कि दोनों की आय का समान प्रतिशत किराए में जाए।',
        'जब कमरे लगभग एक जैसे हों लेकिन वेतन में काफी अंतर हो।',
        'कमरे के वास्तविक आकार और सुविधाओं के आधार पर हिसाब लगाने के लिए मुख्य कैलकुलेटर का उपयोग करें।',
      ],
      faqs: [
        {
          question: 'क्या RentDivider का इंटरैक्टिव कैलकुलेटर आय-आधारित विभाजन करता है?',
          answer: 'वर्तमान में नहीं। कैलकुलेटर बराबर, कमरा-आकार और विशेष सुविधा विभाजन का समर्थन करता है।',
        },
        {
          question: 'आय गणना के लिए ग्रॉस या नेट इनकम में से क्या बेहतर है?',
          answer: 'दोनों में से कोई भी उपयोग किया जा सकता है, बशर्ते सभी व्यक्ति एक ही मानक अपनाएं।',
        },
      ],
    },
  },

  'rent-split-for-couples': {
    en: {
      slug: 'rent-split-for-couples',
      metaTitle: 'Rent Split for Couples Sharing a Room | RentDivider',
      metaDesc: 'Educational guide on splitting rent when a couple shares a bedroom with roommates. Includes common-area + bedroom formula and example.',
      breadcrumb: 'Rent Split for Couples',
      h1: 'How to Split Rent When a Couple Shares a Room',
      directAnswer:
        'When a couple shares one bedroom in a multi-roommate apartment, a common manual method splits half of total rent by bedroom count or room size (for private space) and the other half by total headcount (for shared kitchen, living room, and utilities).',
      unsupportedNotice:
        'Note: Couples/headcount weighting is not currently supported in RentDivider’s interactive calculator, which treats each entry as one room/roommate. This page explains the manual formula used by shared households.',
      formulaTitle: 'Common-Area + Bedroom Hybrid Formula',
      formulaCode: 'Couple Total = (50% Rent × Bedroom Share) + (50% Rent × 2 ÷ Total Occupants)',
      formulaNotes: [
        'In a 2-bedroom apartment with 3 people (1 couple + 1 single roommate), 50% of rent goes to bedrooms and 50% to common spaces.',
        'Shared utilities (electricity, water, internet) are typically divided by total headcount (3 ways, not 2).',
        'The couple then splits their combined share equally or by personal preference between themselves.',
      ],
      example: {
        title: 'Worked Example: $3,000/mo 2-Bedroom Apartment (Couple + 1 Roommate)',
        scenario: 'Using a 50/50 private-vs-common split with equal bedrooms (50% of $1,500 = $750 per bedroom) and 3 occupants ($1,500 ÷ 3 = $500 per person for common space):',
        rows: [
          { roommate: 'Couple (Combined)', details: '1 bedroom ($750) + 2/3 common ($1,000)', rent: '$1,750.00', utilities: '$0.00', total: '$1,750.00', share: '58.3%' },
          { roommate: 'Single Roommate', details: '1 bedroom ($750) + 1/3 common ($500)', rent: '$1,250.00', utilities: '$0.00', total: '$1,250.00', share: '41.7%' },
        ],
      },
      whenToUseTitle: 'Key Factors When Living with a Couple',
      whenToUsePoints: [
        'Two people double the usage of shared kitchen, living room, hallway bath, and utilities.',
        'Dividing rent purely 50/50 by bedroom leaves the single roommate subsidizing extra common-area wear.',
        'Dividing rent purely 3 ways (33.3% each) overcharges the couple who share one bedroom.',
      ],
      faqs: [
        {
          question: 'Does RentDivider’s interactive calculator have a couples or headcount toggle?',
          answer: 'Not currently. The interactive calculator models one roommate per bedroom using Equal, Room-Size, or Amenity-Weighted modes. Use the hybrid formula above for couple households.',
        },
        {
          question: 'How should utilities be split when a couple shares a room?',
          answer: 'Divide utility bills by total headcount (e.g., 3 ways for 1 couple + 1 roommate) since each person consumes water, electricity, and internet.',
        },
      ],
    },
    es: {
      slug: 'rent-split-for-couples',
      metaTitle: 'Dividir Alquiler para Parejas con Compañeros | RentDivider',
      metaDesc: 'Guía educativa para repartir el alquiler cuando una pareja comparte habitación en un piso compartido. Incluye fórmula y ejemplo.',
      breadcrumb: 'Alquiler para Parejas',
      h1: 'Cómo Dividir el Alquiler Cuando una Pareja Comparte Habitación',
      directAnswer:
        'Cuando una pareja comparte dormitorio en un piso compartido, un método habitual reparte el 50% del alquiler por dormitorio (espacio privado) y el otro 50% por número total de ocupantes (zonas comunes y cocina).',
      unsupportedNotice:
        'Nota: El ajuste por parejas o número de ocupantes por cuarto no está disponible actualmente en la calculadora interactiva de RentDivider. Esta guía explica la fórmula manual habitual.',
      formulaTitle: 'Fórmula Híbrida Dormitorio + Zonas Comunes',
      formulaCode: 'Total Pareja = (50% Alquiler × Parte Habitación) + (50% Alquiler × 2 ÷ Total Ocupantes)',
      formulaNotes: [
        'En un piso de 2 habitaciones con 3 personas (1 pareja + 1 compañero), la mitad del alquiler valora las habitaciones y la otra mitad las zonas comunes.',
        'Los suministros compartidos suelen dividirse entre el total de personas (3 partes, no 2).',
        'La pareja reparte después su cuota combinada como prefiera.',
      ],
      example: {
        title: 'Ejemplo: Piso de 2 Habitaciones a $3,000/mes (Pareja + 1 Compañero)',
        scenario: 'Con reparto 50/50 y habitaciones iguales ($750 por cuarto) más $1,500 ÷ 3 = $500 por persona en zonas comunes:',
        rows: [
          { roommate: 'Pareja (Total)', details: '1 dormitorio ($750) + 2/3 comunes ($1,000)', rent: '$1,750.00', utilities: '$0.00', total: '$1,750.00', share: '58.3%' },
          { roommate: 'Compañero Individual', details: '1 dormitorio ($750) + 1/3 comunes ($500)', rent: '$1,250.00', utilities: '$0.00', total: '$1,250.00', share: '41.7%' },
        ],
      },
      whenToUseTitle: 'Puntos Clave al Compartir con una Pareja',
      whenToUsePoints: [
        'Dos personas duplican el uso de cocina, salón y baño compartido.',
        'Dividir 50/50 por habitación perjudica al compañero individual; dividir en 3 partes iguales penaliza a la pareja que comparte cuarto.',
        'El método híbrido equilibra espacio privado y uso común.',
      ],
      faqs: [
        {
          question: '¿Tiene RentDivider un selector automático para parejas?',
          answer: 'Actualmente no. La calculadora interactiva modela un compañero por habitación con división igual, por tamaño o por ventajas.',
        },
        {
          question: '¿Cómo se dividen los gastos cuando hay una pareja?',
          answer: 'Lo habitual es dividir las facturas de suministros entre el número total de personas que viven en la casa.',
        },
      ],
    },
    fr: {
      slug: 'rent-split-for-couples',
      metaTitle: 'Partager le Loyer avec un Couple en Colocation | RentDivider',
      metaDesc: 'Guide éducatif pour répartir le loyer lorsqu’un couple partage une chambre en colocation. Formule hybride et exemple chiffré.',
      breadcrumb: 'Loyer pour Couples',
      h1: 'Comment Répartir le Loyer Quand un Couple Partage une Chambre',
      directAnswer:
        'Lorsqu’un couple partage une chambre en colocation, une méthode courante consiste à répartir 50 % du loyer selon les chambres (espace privé) et 50 % selon le nombre total d’occupants (pièces communes).',
      unsupportedNotice:
        'Remarque : La pondération spécifique aux couples n’est pas intégrée actuellement au calculateur interactif RentDivider. Cette page présente la méthode manuelle de référence.',
      formulaTitle: 'Formule Hybride Chambre + Espaces Communs',
      formulaCode: 'Total Couple = (50 % Loyer × Part Chambre) + (50 % Loyer × 2 ÷ Total Occupants)',
      formulaNotes: [
        'Dans un 2 chambres avec 3 occupants (1 couple + 1 colocataire), 50 % valorisent les chambres et 50 % les espaces communs.',
        'Les charges partagées sont généralement divisées par le nombre total d’occupants (3 parts).',
        'Le couple répartit ensuite sa part commune comme il le souhaite.',
      ],
      example: {
        title: 'Exemple : 2 Chambres à 3 000 €/mois (Couple + 1 Colocataire)',
        scenario: 'Avec un partage 50/50 et chambres égales (750 € par chambre) plus 1 500 € ÷ 3 = 500 € par personne pour les espaces communs :',
        rows: [
          { roommate: 'Couple (Total)', details: '1 chambre (750 €) + 2/3 communs (1 000 €)', rent: '€1,750.00', utilities: '€0.00', total: '€1,750.00', share: '58.3%' },
          { roommate: 'Colocataire Seul', details: '1 chambre (750 €) + 1/3 communs (500 €)', rent: '€1,250.00', utilities: '€0.00', total: '€1,250.00', share: '41.7%' },
        ],
      },
      whenToUseTitle: 'Points Clés en Colocation avec un Couple',
      whenToUsePoints: [
        'Deux personnes doublent l’usage de la cuisine, du salon et de la salle de bain commune.',
        'Un partage 50/50 par chambre désavantage le colocataire seul ; un partage en 3 tiers pénalise le couple.',
        'La formule hybride équilibre espace privé et usage collectif.',
      ],
      faqs: [
        {
          question: 'Le calculateur interactif RentDivider propose-t-il une option couple ?',
          answer: 'Pas actuellement. Le calculateur gère un colocataire par chambre via Part Égale, Taille de Chambre ou Avantages Évolués.',
        },
        {
          question: 'Comment diviser les charges avec un couple ?',
          answer: 'Divisez les factures par le nombre total d’habitants (ex. 3 parts pour 1 couple + 1 colocataire).',
        },
      ],
    },
    de: {
      slug: 'rent-split-for-couples',
      metaTitle: 'Miete für Paare in der WG Aufteilen | RentDivider',
      metaDesc: 'Ratgeber zur fairen Mietaufteilung, wenn ein Paar in einer WG ein Zimmer teilt. Mit Hybrid-Formel und Rechenbeispiel.',
      breadcrumb: 'Miete für Paare',
      h1: 'Mietaufteilung Wenn ein Paar ein WG-Zimmer Teilt',
      directAnswer:
        'Teilt sich ein Paar ein Schlafzimmer in einer WG, wird häufig die Hälfte der Miete auf die Zimmer (Privatfläche) und die andere Hälfte auf alle Bewohner nach Köpfen (Gemeinschaftsflächen) aufgeteilt.',
      unsupportedNotice:
        'Hinweis: Eine automatische Paar- oder Kopfzahlgewichtung wird im interaktiven RentDivider-Rechner derzeit nicht unterstützt. Diese Seite erklärt die manuelle Formel.',
      formulaTitle: 'Hybrid-Formel: Zimmer + Gemeinschaftsfläche',
      formulaCode: 'Paar-Anteil = (50 % Miete × Zimmeranteil) + (50 % Miete × 2 ÷ Gesamtbewohner)',
      formulaNotes: [
        'In einer 2-Zimmer-WG mit 3 Personen (1 Paar + 1 Mitbewohner) entfallen 50 % auf die Zimmer und 50 % auf Küche/Wohnzimmer.',
        'Nebenkosten werden üblicherweise durch alle Bewohner (3 Teile, nicht 2) geteilt.',
        'Das Paar teilt seinen Gesamtanteil anschließend untereinander auf.',
      ],
      example: {
        title: 'Beispiel: 3.000 € 2-Zimmer-WG (Paar + 1 Mitbewohner)',
        scenario: 'Bei 50/50-Aufteilung und gleichen Zimmern (750 € je Zimmer) plus 1.500 € ÷ 3 = 500 € pro Person für Gemeinschaftsflächen:',
        rows: [
          { roommate: 'Paar (Gesamt)', details: '1 Zimmer (750 €) + 2/3 Gemeinschaft (1.000 €)', rent: '€1,750.00', utilities: '€0.00', total: '€1,750.00', share: '58.3%' },
          { roommate: 'Einzelperson', details: '1 Zimmer (750 €) + 1/3 Gemeinschaft (500 €)', rent: '€1,250.00', utilities: '€0.00', total: '€1,250.00', share: '41.7%' },
        ],
      },
      whenToUseTitle: 'Worauf bei Paaren in der WG zu Achten Ist',
      whenToUsePoints: [
        'Zwei Personen verdoppeln die Nutzung von Küche, Wohnzimmer und Bad.',
        'Eine reine 50/50-Teilung benachteiligt die Einzelperson; eine reine Drittelung benachteiligt das Paar im gemeinsamen Zimmer.',
        'Die Hybrid-Formel gleicht Privat- und Gemeinschaftsnutzung fair aus.',
      ],
      faqs: [
        {
          question: 'Hat der interaktive RentDivider-Rechner eine Paar-Option?',
          answer: 'Derzeit nicht. Der Rechner bildet eine Person pro Zimmer über Gleiche Aufteilung, Zimmergröße oder Erweiterte Extras ab.',
        },
        {
          question: 'Wie werden Nebenkosten bei einem Paar geteilt?',
          answer: 'Teile die Nebenkosten durch die Gesamtzahl der Bewohner (z. B. durch 3 bei 1 Paar + 1 Mitbewohner).',
        },
      ],
    },
    hi: {
      slug: 'rent-split-for-couples',
      metaTitle: 'कपल्स के लिए किराया विभाजन गाइड | RentDivider',
      metaDesc: 'जब कोई कपल रूममेट्स के साथ एक कमरा साझा करे तो किराया कैसे बांटें। साझा क्षेत्र + कमरा सूत्र और उदाहरण देखें।',
      breadcrumb: 'कपल्स के लिए किराया',
      h1: 'जब कोई कपल एक कमरा साझा करे तो किराया कैसे बांटें',
      directAnswer:
        'जब कोई कपल साझा फ्लैट में एक कमरा साझा करता है, तो एक प्रचलित तरीका किराए के 50% को कमरों के हिसाब से (निजी स्थान) और शेष 50% को कुल व्यक्तियों की संख्या के हिसाब से (साझा रसोई और हॉल) बांटता है।',
      unsupportedNotice:
        'नोट: कपल्स या प्रति-कमरा व्यक्ति संख्या वेटेज वर्तमान में RentDivider के इंटरैक्टिव कैलकुलेटर में उपलब्ध नहीं है। यह पृष्ठ मैन्युअल गणना के लिए सूत्र समझाता है।',
      formulaTitle: 'कमरा + साझा क्षेत्र हाइब्रिड सूत्र',
      formulaCode: 'कपल का कुल हिस्सा = (50% किराया × कमरा हिस्सा) + (50% किराया × 2 ÷ कुल व्यक्ति)',
      formulaNotes: [
        '3 लोगों (1 कपल + 1 सिंगल रूममेट) वाले 2-बेडरूम फ्लैट में 50% किराया कमरों के लिए और 50% साझा हॉल/रसोई के लिए रखा जाता है।',
        'बिजली, पानी और इंटरनेट जैसे साझा खर्चे कुल व्यक्तियों (3 भागों) में बांटे जाते हैं।',
        'कपल अपना संयुक्त हिस्सा आपस में बराबर या अपनी सुविधा से बांट सकते हैं।',
      ],
      example: {
        title: 'उदाहरण: ₹3,000 का 2-बेडरूम फ्लैट (कपल + 1 रूममेट)',
        scenario: '50/50 निजी-बनाम-साझा विभाजन में समान कमरों (₹750 प्रति कमरा) और साझा क्षेत्र (₹1,500 ÷ 3 = ₹500 प्रति व्यक्ति) पर:',
        rows: [
          { roommate: 'कपल (संयुक्त)', details: '1 कमरा (₹750) + 2/3 साझा (₹1,000)', rent: '₹1,750.00', utilities: '₹0.00', total: '₹1,750.00', share: '58.3%' },
          { roommate: 'सिंगल रूममेट', details: '1 कमरा (₹750) + 1/3 साझा (₹500)', rent: '₹1,250.00', utilities: '₹0.00', total: '₹1,250.00', share: '41.7%' },
        ],
      },
      whenToUseTitle: 'कपल के साथ फ्लैट साझा करते समय मुख्य बातें',
      whenToUsePoints: [
        'दो लोग रसोई, हॉल और साझा बाथरूम का दोगुना उपयोग करते हैं।',
        'केवल कमरे के हिसाब से 50/50 बांटने से सिंगल रूममेट पर अतिरिक्त बोझ पड़ता है, जबकि 3 बराबर भाग करने से एक कमरा साझा करने वाले कपल पर।',
        'हाइब्रिड सूत्र निजी कमरे और साझा उपयोग दोनों के बीच संतुलन बनाता है।',
      ],
      faqs: [
        {
          question: 'क्या RentDivider कैलकुलेटर में कपल्स के लिए अलग विकल्प है?',
          answer: 'वर्तमान में नहीं। इंटरैक्टिव कैलकुलेटर बराबर, कमरा आकार और विशेष सुविधा मोड के साथ प्रति कमरा एक रूममेट मॉडल पर काम करता है।',
        },
        {
          question: 'कपल होने पर साझा बिजली-पानी का बिल कैसे बांटा जाए?',
          answer: 'उपयोगिता बिलों को घर में रहने वाले कुल व्यक्तियों की संख्या से भाग दें (जैसे 1 कपल + 1 रूममेट के लिए 3 भाग)।',
        },
      ],
    },
  },
};

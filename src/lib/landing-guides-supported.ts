import type { Language } from './i18n';
import { GUIDE_DATA } from './guide-data';
import type { GuideLandingContent } from './landing-guides-types';

export const SUPPORTED_LANDING_GUIDES: Record<
  'rent-split-by-room-size' | 'rent-split-by-amenities' | 'rent-and-utilities-split',
  Record<Language, GuideLandingContent>
> = {
  'rent-split-by-room-size': {
    en: {
      slug: 'rent-split-by-room-size',
      metaTitle: 'Rent Split by Room Size – Square Footage Formula | RentDivider',
      metaDesc: 'Learn how to split rent fairly by bedroom square footage. Includes exact formula, worked 3-roommate example, and free rent split calculator.',
      breadcrumb: 'Rent Split by Room Size',
      h1: 'How to Split Rent by Room Size (Square Footage)',
      directAnswer:
        'To split rent by room size, divide each roommate’s bedroom square footage by the total square footage of all bedrooms combined, then multiply by the total monthly rent. Common areas such as the kitchen and living room are not added to individual bedroom totals because every roommate shares them.',
      formulaTitle: 'Room-Size Rent Split Formula',
      formulaCode: 'Roommate Rent = Total Monthly Rent × (Room Sq Ft ÷ Total Bedroom Sq Ft)',
      formulaNotes: [
        'Measure each private bedroom in square feet (or square meters—the ratio is identical as long as every room uses the same unit).',
        'Shared utilities (electricity, internet, water) are still divided equally among all roommates.',
        'In RentDivider, select Room Details without toggling private amenity perks to use pure Room-Size mode.',
      ],
      example: GUIDE_DATA.en.examples[1],
      whenToUseTitle: 'When to Use Room-Size Splitting',
      whenToUsePoints: [
        'Bedrooms differ noticeably in floor space (for example, 240 sq ft vs. 100 sq ft).',
        'No single bedroom has major exclusive perks such as a private bathroom or dedicated garage.',
        'Roommates want a simple, objective ratio based strictly on measurable space.',
      ],
      faqs: [
        {
          question: 'Should common areas like the living room be included in bedroom square footage?',
          answer: 'No. Because all roommates share common areas equally, only private bedroom areas are used to calculate the room-size ratio.',
        },
        {
          question: 'Does square footage vs. square meters change the rent split?',
          answer: 'No. The ratio (Room Area ÷ Total Bedroom Area) stays identical whether you measure in square feet or square meters.',
        },
        {
          question: 'How does RentDivider handle a 60/40 room-size split?',
          answer: 'If two bedrooms measure 240 sq ft and 160 sq ft (400 sq ft total), 240 ÷ 400 = 60% and 160 ÷ 400 = 40%, so RentDivider automatically assigns 60% and 40% of base rent.',
        },
      ],
    },
    es: {
      slug: 'rent-split-by-room-size',
      metaTitle: 'Dividir Alquiler por Tamaño de Habitación | RentDivider',
      metaDesc: 'Aprende a dividir el alquiler de forma justa según la superficie de cada habitación. Incluye fórmula exacta, ejemplo práctico y calculadora gratuita.',
      breadcrumb: 'Alquiler por Tamaño',
      h1: 'Cómo Dividir el Alquiler por Tamaño de Habitación',
      directAnswer:
        'Para dividir el alquiler por tamaño de habitación, divide la superficie del dormitorio de cada compañero entre la superficie total de todos los dormitorios y multiplica el resultado por el alquiler mensual total. Las zonas comunes no se suman porque todos las comparten por igual.',
      formulaTitle: 'Fórmula por Tamaño de Habitación',
      formulaCode: 'Alquiler = Alquiler Total × (Superficie de la Habitación ÷ Superficie Total)',
      formulaNotes: [
        'Mide cada dormitorio privado usando la misma unidad (pies² o metros²; la proporción es exactamente la misma).',
        'Los servicios compartidos (luz, internet, agua) se siguen dividiendo a partes iguales.',
        'En RentDivider, introduce los tamaños en el Paso 2 sin marcar ventajas privadas para usar el modo Tamaño de Habitación.',
      ],
      example: GUIDE_DATA.es.examples[1],
      whenToUseTitle: 'Cuándo Usar el Reparto por Tamaño',
      whenToUsePoints: [
        'Los dormitorios tienen diferencias claras de tamaño (por ejemplo, 240 frente a 100 pies²).',
        'Ninguna habitación tiene extras exclusivos importantes como baño privado o garaje.',
        'Buscáis una proporción objetiva basada únicamente en metros medibles.',
      ],
      faqs: [
        {
          question: '¿Se incluyen el salón o la cocina en la medición?',
          answer: 'No. Al ser espacios compartidos por igual, solo se miden los dormitorios privados para calcular la proporción.',
        },
        {
          question: '¿Cambia el resultado si mido en metros cuadrados en vez de pies cuadrados?',
          answer: 'No. La proporción entre habitaciones es idéntica siempre que todas se midan en la misma unidad.',
        },
      ],
    },
    fr: {
      slug: 'rent-split-by-room-size',
      metaTitle: 'Diviser le Loyer selon la Taille des Chambres | RentDivider',
      metaDesc: 'Apprenez à répartir le loyer selon la surface de chaque chambre. Formule exacte, exemple chiffré et calculateur gratuit.',
      breadcrumb: 'Loyer par Surface',
      h1: 'Comment Diviser le Loyer selon la Taille des Chambres',
      directAnswer:
        'Pour répartir le loyer selon la taille des chambres, divisez la surface de chaque chambre par la surface totale de toutes les chambres, puis multipliez par le loyer mensuel total. Les pièces communes ne sont pas incluses car elles sont partagées à parts égales.',
      formulaTitle: 'Formule Proportionnelle à la Surface',
      formulaCode: 'Loyer = Loyer Total × (Surface Chambre ÷ Surface Totale des Chambres)',
      formulaNotes: [
        'Mesurez chaque chambre privée avec la même unité (m² ou pieds² : le ratio reste identique).',
        'Les charges partagées (électricité, internet, eau) restent divisées à parts égales.',
        'Dans RentDivider, saisissez les surfaces à l’étape 2 sans cocher d’équipements privés pour activer le mode Taille de Chambre.',
      ],
      example: GUIDE_DATA.fr.examples[1],
      whenToUseTitle: 'Quand Utiliser le Partage par Surface',
      whenToUsePoints: [
        'Les chambres ont des tailles sensiblement différentes (ex. 240 vs 100 pieds²).',
        'Aucune chambre ne dispose d’avantages privés majeurs (salle de bain privée ou garage).',
        'Les colocataires souhaitent un calcul objectif basé uniquement sur la surface.',
      ],
      faqs: [
        {
          question: 'Faut-il inclure le salon ou la cuisine dans le calcul ?',
          answer: 'Non. Comme les pièces communes sont utilisées par tous, seule la surface des chambres privées entre dans le ratio.',
        },
        {
          question: 'Le résultat change-t-il en mètres carrés plutôt qu’en pieds carrés ?',
          answer: 'Non. Le pourcentage reste identique tant que toutes les chambres utilisent la même unité.',
        },
      ],
    },
    de: {
      slug: 'rent-split-by-room-size',
      metaTitle: 'Miete nach Zimmergröße Teilen – Flächenformel | RentDivider',
      metaDesc: 'Erfahre, wie man die Miete fair nach Zimmergröße aufteilt. Mit exakter Formel, Rechenbeispiel und kostenlosem Mietrechner.',
      breadcrumb: 'Miete nach Zimmergröße',
      h1: 'Miete Fair nach Zimmergröße Aufteilen',
      directAnswer:
        'Um die Miete nach Zimmergröße aufzuteilen, teilst du die Fläche jedes Schlafzimmers durch die Gesamtfläche aller Schlafzimmer und multiplizierst das Ergebnis mit der monatlichen Gesamtmiete. Gemeinschaftsflächen werden nicht einbezogen, da alle sie gemeinsam nutzen.',
      formulaTitle: 'Formel nach Zimmergröße',
      formulaCode: 'Mietanteil = Gesamtmiete × (Zimmerfläche ÷ Summe aller Zimmerflächen)',
      formulaNotes: [
        'Miss alle privaten Zimmer in derselben Einheit (Quadratmeter oder Sq Ft – das Verhältnis ist identisch).',
        'Gemeinsame Nebenkosten (Strom, WLAN, Wasser) werden weiterhin gleichmäßig aufgeteilt.',
        'Gib in RentDivider in Schritt 2 die Zimmergrößen ohne private Extras ein, um den reinen Zimmergrößen-Modus zu nutzen.',
      ],
      example: GUIDE_DATA.de.examples[1],
      whenToUseTitle: 'Wann die Flächenaufteilung Passt',
      whenToUsePoints: [
        'Die Zimmer unterscheiden sich spürbar in der Größe (z. B. 240 vs. 100 sq ft).',
        'Kein Zimmer hat größere exklusive Extras wie ein eigenes Bad oder eine Garage.',
        'Alle Mitbewohner möchten ein objektives, leicht nachvollziehbares Verhältnis.',
      ],
      faqs: [
        {
          question: 'Werden Küche und Wohnzimmer bei der Zimmerfläche mitgezählt?',
          answer: 'Nein. Da Gemeinschaftsräume von allen gleich genutzt werden, zählen nur die privaten Schlafzimmerflächen.',
        },
        {
          question: 'Macht es einen Unterschied, ob ich in Quadratmetern oder Sq Ft rechne?',
          answer: 'Nein. Solange alle Zimmer in derselben Einheit gemessen werden, bleibt das Prozentverhältnis identisch.',
        },
      ],
    },
    hi: {
      slug: 'rent-split-by-room-size',
      metaTitle: 'कमरे के आकार के अनुसार किराया विभाजन | RentDivider',
      metaDesc: 'जानें कि कमरे के क्षेत्रफल (वर्ग फीट) के अनुसार किराया कैसे बांटें। सटीक सूत्र, उदाहरण और मुफ्त किराया कैलकुलेटर।',
      breadcrumb: 'कमरे के आकार से किराया',
      h1: 'कमरे के आकार (वर्ग फीट) के अनुसार किराया कैसे बांटें',
      directAnswer:
        'कमरे के आकार के अनुसार किराया बांटने के लिए, प्रत्येक रूममेट के बेडरूम के क्षेत्रफल को सभी बेडरूम के कुल क्षेत्रफल से भाग दें और कुल मासिक किराए से गुणा करें। रसोई और हॉल जैसे साझा हिस्से इसमें नहीं जोड़े जाते क्योंकि सभी उनका बराबर उपयोग करते हैं।',
      formulaTitle: 'कमरा आकार किराया सूत्र',
      formulaCode: 'रूममेट किराया = कुल मासिक किराया × (कमरा वर्ग फीट ÷ कुल बेडरूम वर्ग फीट)',
      formulaNotes: [
        'हर निजी बेडरूम को एक ही इकाई (वर्ग फीट या वर्ग मीटर) में मापें—अनुपात समान रहता है।',
        'बिजली, इंटरनेट और पानी जैसे साझा खर्चे सभी में बराबर बंटते हैं।',
        'RentDivider के चरण 2 में बिना निजी सुविधाएं चुने केवल कमरे का आकार भरें।',
      ],
      example: GUIDE_DATA.hi.examples[1],
      whenToUseTitle: 'कमरा-आकार विभाजन कब चुनें',
      whenToUsePoints: [
        'जब कमरों के आकार में साफ अंतर हो (जैसे 240 वर्ग फीट बनाम 100 वर्ग फीट)।',
        'जब किसी कमरे में निजी बाथरूम या गैराज जैसी बड़ी अतिरिक्त सुविधा न हो।',
        'जब सभी रूममेट्स मापने योग्य स्थान के आधार पर सरल और निष्पक्ष हिसाब चाहें।',
      ],
      faqs: [
        {
          question: 'क्या इसमें हॉल और रसोई का क्षेत्रफल भी जोड़ा जाता है?',
          answer: 'नहीं। साझा क्षेत्रों का उपयोग सभी बराबर करते हैं, इसलिए अनुपात के लिए केवल निजी बेडरूम का क्षेत्रफल लिया जाता है।',
        },
        {
          question: 'क्या वर्ग मीटर में मापने से किराए का हिस्सा बदल जाएगा?',
          answer: 'नहीं। जब तक सभी कमरे एक ही इकाई में मापे जाएं, प्रतिशत अनुपात बिल्कुल समान रहता है।',
        },
      ],
    },
  },

  'rent-split-by-amenities': {
    en: {
      slug: 'rent-split-by-amenities',
      metaTitle: 'Rent Split by Amenities – Private Bath & Perks | RentDivider',
      metaDesc: 'Calculate fair roommate rent when rooms have private bathrooms, walk-in closets, balconies, or garage parking. See exact weights and worked example.',
      breadcrumb: 'Rent Split by Amenities',
      h1: 'How to Split Rent by Room Amenities & Perks',
      directAnswer:
        'When one bedroom includes a private bathroom, walk-in closet, balcony, or garage spot, RentDivider’s Advanced Perks mode combines room size (40%) with fixed amenity weights (25% bath, 15% closet, 10% balcony, 10% garage) to calculate each roommate’s share.',
      formulaTitle: 'Weighted Multi-Factor Formula',
      formulaCode: 'Score = (SqFt ÷ Avg SqFt × 4.0) + (Bath × 2.5) + (Closet × 1.5) + (Balcony × 1.0) + (Garage × 1.0)',
      formulaNotes: [
        'Each roommate’s base rent share equals Total Rent × (Room Score ÷ Sum of All Scores).',
        'Factor weights are fixed in the calculator UI (40 / 25 / 15 / 10 / 10) to provide a consistent, neutral baseline.',
        'Shared utilities remain divided equally across all roommates.',
      ],
      weightsRows: GUIDE_DATA.en.weightsRows,
      example: GUIDE_DATA.en.examples[2],
      whenToUseTitle: 'When to Use Amenity-Based Splitting',
      whenToUsePoints: [
        'One roommate has a master suite with an ensuite private bathroom while others share a hallway bath.',
        'A bedroom includes exclusive perks like a walk-in closet, private balcony, or covered garage parking.',
        'Roommates want both square footage and private conveniences reflected in monthly rent.',
      ],
      faqs: [
        {
          question: 'Can I customize the amenity weight percentages in RentDivider?',
          answer: 'No. RentDivider uses fixed weights (40% room size, 25% private bath, 15% walk-in closet, 10% balcony, 10% garage) so roommates have a standardized, objective baseline.',
        },
        {
          question: 'How much does a private bathroom affect the rent split?',
          answer: 'Private bathroom access carries a 25% weight in the multi-factor score (1.0 when included vs. 0.3 when shared), which increases the master bedroom share proportionally.',
        },
      ],
    },
    es: {
      slug: 'rent-split-by-amenities',
      metaTitle: 'Dividir Alquiler por Comodidades y Baño Privado | RentDivider',
      metaDesc: 'Calcula un alquiler justo cuando hay baño privado, vestidor, balcón o garaje. Consulta los pesos fijos y un ejemplo resuelto.',
      breadcrumb: 'Alquiler por Ventajas',
      h1: 'Cómo Dividir el Alquiler según Ventajas Privadas',
      directAnswer:
        'Cuando una habitación incluye baño privado, vestidor, balcón o plaza de garaje, el modo Ventajas Avanzadas de RentDivider combina el tamaño de la habitación (40%) con pesos fijos (25% baño, 15% vestidor, 10% balcón, 10% garaje) para calcular cada cuota.',
      formulaTitle: 'Fórmula Ponderada Multifactorial',
      formulaCode: 'Puntuación = (Sup ÷ Media × 4.0) + (Baño × 2.5) + (Vestidor × 1.5) + (Balcón × 1.0) + (Garaje × 1.0)',
      formulaNotes: [
        'La cuota de alquiler base equivale a Alquiler Total × (Puntuación ÷ Suma de Puntuaciones).',
        'Los pesos son fijos (40 / 25 / 15 / 10 / 10) para ofrecer una referencia neutral y consistente.',
        'Los servicios compartidos se siguen dividiendo en partes iguales.',
      ],
      weightsRows: GUIDE_DATA.es.weightsRows,
      example: GUIDE_DATA.es.examples[2],
      whenToUseTitle: 'Cuándo Usar el Reparto por Ventajas',
      whenToUsePoints: [
        'Un dormitorio principal tiene baño en suite mientras otros comparten baño en el pasillo.',
        'Una habitación incluye vestidor, balcón privado o plaza de garaje exclusiva.',
        'Queréis reflejar tanto el tamaño como las comodidades privadas en el alquiler.',
      ],
      faqs: [
        {
          question: '¿Se pueden modificar manualmente los porcentajes de cada ventaja?',
          answer: 'No. RentDivider utiliza pesos fijos (40% tamaño, 25% baño, 15% vestidor, 10% balcón, 10% garaje) para mantener un criterio objetivo y estándar.',
        },
        {
          question: '¿Cuánto influye tener baño privado en el cálculo?',
          answer: 'El baño privado tiene un peso del 25% en la puntuación (1.0 si es privado frente a 0.3 si es compartido), aumentando proporcionalmente la cuota de esa habitación.',
        },
      ],
    },
    fr: {
      slug: 'rent-split-by-amenities',
      metaTitle: 'Diviser le Loyer selon les Équipements Privés | RentDivider',
      metaDesc: 'Calculez un loyer équitable avec salle de bain privée, dressing, balcon ou garage. Pondérations fixes et exemple chiffré.',
      breadcrumb: 'Loyer par Équipements',
      h1: 'Comment Diviser le Loyer selon les Équipements Privés',
      directAnswer:
        'Lorsqu’une chambre dispose d’une salle de bain privée, d’un dressing, d’un balcon ou d’un garage, le mode Avantages Évolués de RentDivider combine la surface (40 %) avec des pondérations fixes (25 % SDB, 15 % dressing, 10 % balcon, 10 % garage).',
      formulaTitle: 'Formule Pondérée Multifactorielle',
      formulaCode: 'Score = (Surf ÷ Moy × 4,0) + (SDB × 2,5) + (Dressing × 1,5) + (Balcon × 1,0) + (Garage × 1,0)',
      formulaNotes: [
        'La part de loyer de base vaut Loyer Total × (Score Chambre ÷ Somme des Scores).',
        'Les pondérations sont fixes (40 / 25 / 15 / 10 / 10) afin d’offrir une base neutre et cohérente.',
        'Les charges partagées restent divisées à parts égales.',
      ],
      weightsRows: GUIDE_DATA.fr.weightsRows,
      example: GUIDE_DATA.fr.examples[2],
      whenToUseTitle: 'Quand Utiliser la Pondération par Équipements',
      whenToUsePoints: [
        'Une suite dispose d’une salle de bain privative alors que les autres partagent une salle de bain commune.',
        'Une chambre bénéficie d’un dressing, d’un balcon privé ou d’une place de garage dédiée.',
        'Les colocataires souhaitent valoriser à la fois la surface et le confort privé.',
      ],
      faqs: [
        {
          question: 'Peut-on modifier les pourcentages de pondération dans RentDivider ?',
          answer: 'Non. RentDivider utilise des poids fixes (40 % surface, 25 % salle de bain, 15 % dressing, 10 % balcon, 10 % garage) pour garantir une référence objective.',
        },
        {
          question: 'Quel est l’impact d’une salle de bain privée ?',
          answer: 'La salle de bain privée représente 25 % du score multifactoriel (1,0 si présente contre 0,3 sinon), augmentant la part de la suite en conséquence.',
        },
      ],
    },
    de: {
      slug: 'rent-split-by-amenities',
      metaTitle: 'Miete nach Ausstattung & Eigenem Bad Teilen | RentDivider',
      metaDesc: 'Berechne faire WG-Miete bei eigenem Bad, begehbarem Schrank, Balkon oder Garage. Mit festen Gewichtungen und Rechenbeispiel.',
      breadcrumb: 'Miete nach Ausstattung',
      h1: 'Miete nach Zimmerausstattung & Extras Aufteilen',
      directAnswer:
        'Verfügt ein Zimmer über ein eigenes Bad, einen begehbaren Schrank, einen Balkon oder einen Garagenstellplatz, kombiniert RentDivider im Modus Erweiterte Extras die Zimmergröße (40 %) mit festen Gewichtungen (25 % Bad, 15 % Schrank, 10 % Balkon, 10 % Garage).',
      formulaTitle: 'Gewichtete Multi-Faktor-Formel',
      formulaCode: 'Score = (Fläche ÷ Ø × 4,0) + (Bad × 2,5) + (Schrank × 1,5) + (Balkon × 1,0) + (Garage × 1,0)',
      formulaNotes: [
        'Der Mietanteil entspricht Gesamtmiete × (Zimmerscore ÷ Gesamtpunktzahl).',
        'Die Gewichtungen sind im Rechner fest vorgegeben (40 / 25 / 15 / 10 / 10), um eine neutrale Basis zu schaffen.',
        'Gemeinsame Nebenkosten werden weiterhin gleichmäßig geteilt.',
      ],
      weightsRows: GUIDE_DATA.de.weightsRows,
      example: GUIDE_DATA.de.examples[2],
      whenToUseTitle: 'Wann Ausstattungsgewichtung Sinnvoll Ist',
      whenToUsePoints: [
        'Ein Zimmer hat ein eigenes Bad, während andere sich ein Gemeinschaftsbad teilen.',
        'Ein Zimmer bietet exklusive Extras wie begehbaren Kleiderschrank, Balkon oder Garage.',
        'Beide Faktoren – Fläche und privater Komfort – sollen berücksichtigt werden.',
      ],
      faqs: [
        {
          question: 'Kann ich die Gewichtungen in RentDivider selbst anpassen?',
          answer: 'Nein. RentDivider arbeitet mit festen Gewichtungen (40 % Größe, 25 % Bad, 15 % Schrank, 10 % Balkon, 10 % Garage) als standardisierte Berechnungsgrundlage.',
        },
        {
          question: 'Wie stark wirkt sich ein eigenes Bad auf die Miete aus?',
          answer: 'Ein eigenes Bad fließt mit 25 % Gewichtung in den Score ein (1,0 statt 0,3), wodurch das Zimmer einen entsprechend höheren Anteil trägt.',
        },
      ],
    },
    hi: {
      slug: 'rent-split-by-amenities',
      metaTitle: 'निजी सुविधाओं के अनुसार किराया विभाजन | RentDivider',
      metaDesc: 'निजी बाथरूम, बड़ी अलमारी, बाल्कनी या गैराज पार्किंग वाले कमरों का सही किराया निकालें। निश्चित वेटेज और उदाहरण देखें।',
      breadcrumb: 'सुविधाओं से किराया',
      h1: 'निजी सुविधाओं के अनुसार किराया कैसे बांटें',
      directAnswer:
        'जब किसी बेडरूम में निजी बाथरूम, बड़ी अलमारी, बाल्कनी या गैराज पार्किंग हो, तो RentDivider का विशेष सुविधा मोड कमरे के आकार (40%) के साथ निश्चित वेटेज (25% बाथरूम, 15% अलमारी, 10% बाल्कनी, 10% गैराज) को जोड़कर प्रत्येक रूममेट का हिस्सा तय करता है।',
      formulaTitle: 'भारित मल्टी-फैक्टर सूत्र',
      formulaCode: 'स्कोर = (वर्ग फीट ÷ औसत × 4.0) + (बाथरूम × 2.5) + (अलमारी × 1.5) + (बाल्कनी × 1.0) + (गैराज × 1.0)',
      formulaNotes: [
        'प्रत्येक रूममेट का मूल किराया = कुल किराया × (कमरा स्कोर ÷ सभी स्कोर का योग)।',
        'कैलकुलेटर में वेटेज निश्चित (40 / 25 / 15 / 10 / 10) रखे गए हैं ताकि एक निष्पक्ष मानक बना रहे।',
        'साझा खर्चे सभी रूममेट्स में बराबर बंटते हैं।',
      ],
      weightsRows: GUIDE_DATA.hi.weightsRows,
      example: GUIDE_DATA.hi.examples[2],
      whenToUseTitle: 'सुविधा-आधारित विभाजन कब चुनें',
      whenToUsePoints: [
        'जब एक कमरे में अटैच्ड निजी बाथरूम हो और बाकी रूममेट्स साझा बाथरूम इस्तेमाल करें।',
        'जब किसी कमरे में बड़ी अलमारी, निजी बाल्कनी या अलग गैराज पार्किंग हो।',
        'जब कमरे के आकार के साथ-साथ निजी आराम की सुविधाओं को भी किराए में शामिल करना हो।',
      ],
      faqs: [
        {
          question: 'क्या मैं RentDivider में सुविधाओं का वेटेज प्रतिशत बदल सकता हूँ?',
          answer: 'नहीं। RentDivider निश्चित वेटेज (40% आकार, 25% बाथरूम, 15% अलमारी, 10% बाल्कनी, 10% गैराज) का उपयोग करता है ताकि सभी के लिए एक तटस्थ आधार बना रहे।',
        },
        {
          question: 'निजी बाथरूम होने से किराए पर कितना असर पड़ता है?',
          answer: 'निजी बाथरूम का स्कोर में 25% योगदान होता है (निजी होने पर 1.0 बनाम साझा होने पर 0.3), जिससे उस कमरे का हिस्सा आनुपातिक रूप से बढ़ जाता है।',
        },
      ],
    },
  },

  'rent-and-utilities-split': {
    en: {
      slug: 'rent-and-utilities-split',
      metaTitle: 'Rent & Utilities Split – Shared Bills Guide | RentDivider',
      metaDesc: 'Learn how to split monthly rent and shared utilities (electric, gas, internet, water) fairly among roommates with worked examples.',
      breadcrumb: 'Rent & Utilities Split',
      h1: 'How to Split Rent and Shared Utilities with Roommates',
      directAnswer:
        'RentDivider separates base rent from shared utility bills: base rent can be split equally, by room size, or by private amenities, while active shared utilities (electricity, gas, internet, water) are always divided equally among all roommates.',
      formulaTitle: 'Combined Rent + Utilities Formula',
      formulaCode: 'Total Share = Base Rent Share + (Sum of Active Utilities ÷ Number of Roommates)',
      formulaNotes: [
        'Only utilities checked as active with an amount greater than 0 are included in the total.',
        'Separating utilities prevents bedroom size or private baths from inflating a roommate’s share of Wi-Fi or electricity.',
        'RentDivider reconciles any 1-cent rounding difference on the last roommate so grand totals match exactly.',
      ],
      example: GUIDE_DATA.en.examples[3],
      whenToUseTitle: 'Best Practices for Shared Utility Bills',
      whenToUsePoints: [
        'List recurring monthly bills (Electric & Gas, High-Speed Wi-Fi, Water & Trash) in Step 3 of the calculator.',
        'Uncheck any utility bill that a landlord already includes in base rent.',
        'Export the combined Rent + Utilities table as a PDF or CSV for monthly roommate records.',
      ],
      faqs: [
        {
          question: 'Why does RentDivider split utilities equally even when rooms are different sizes?',
          answer: 'Shared services like internet, trash, water, and common-area electricity reflect household consumption rather than bedroom size, so dividing them equally keeps rent adjustments focused on room value.',
        },
        {
          question: 'Can I skip utilities if they are included in rent?',
          answer: 'Yes. In Step 3, click "Skip utilities" or uncheck individual bills to calculate base rent only.',
        },
      ],
    },
    es: {
      slug: 'rent-and-utilities-split',
      metaTitle: 'Dividir Alquiler y Servicios Compartidos | RentDivider',
      metaDesc: 'Aprende a repartir el alquiler mensual y los gastos compartidos (luz, gas, internet, agua) entre compañeros con ejemplos reales.',
      breadcrumb: 'Alquiler y Servicios',
      h1: 'Cómo Dividir el Alquiler y los Servicios Compartidos',
      directAnswer:
        'RentDivider separa el alquiler base de las facturas compartidas: el alquiler base puede dividirse por igual, por tamaño o por ventajas, mientras que los servicios activos (luz, gas, internet, agua) se reparten siempre en partes iguales entre todos.',
      formulaTitle: 'Fórmula Combinada de Alquiler + Servicios',
      formulaCode: 'Cuota Total = Parte de Alquiler + (Suma de Servicios Activos ÷ Número de Compañeros)',
      formulaNotes: [
        'Solo se suman los servicios marcados como activos con un importe mayor que 0.',
        'Separar los servicios evita que el tamaño del dormitorio encarezca la cuota de internet o electricidad.',
        'RentDivider ajusta cualquier céntimo de redondeo en el último compañero para cuadrar el total exacto.',
      ],
      example: GUIDE_DATA.es.examples[3],
      whenToUseTitle: 'Buenas Prácticas para Gastos Compartidos',
      whenToUsePoints: [
        'Añade los recibos mensuales habituales (Luz y Gas, Wi-Fi, Agua) en el Paso 3.',
        'Desmarca cualquier suministro que ya venga incluido en el alquiler del piso.',
        'Exporta la tabla combinada en PDF o CSV para llevar el control mensual.',
      ],
      faqs: [
        {
          question: '¿Por qué los servicios se reparten por igual aunque las habitaciones tengan distinto tamaño?',
          answer: 'Suministros como internet, agua o basura responden al consumo compartido del hogar, no al tamaño de cada dormitorio.',
        },
        {
          question: '¿Puedo omitir los servicios si están incluidos en el alquiler?',
          answer: 'Sí. En el Paso 3 puedes pulsar "Omitir servicios" o desmarcar cada factura individual.',
        },
      ],
    },
    fr: {
      slug: 'rent-and-utilities-split',
      metaTitle: 'Partager Loyer et Charges en Colocation | RentDivider',
      metaDesc: 'Découvrez comment répartir le loyer mensuel et les charges partagées (électricité, gaz, internet, eau) entre colocataires avec exemples.',
      breadcrumb: 'Loyer & Charges',
      h1: 'Comment Répartir le Loyer et les Charges Partagées',
      directAnswer:
        'RentDivider sépare le loyer de base des factures partagées : le loyer de base peut être réparti à parts égales, selon la surface ou selon les équipements, tandis que les charges actives (électricité, gaz, internet, eau) sont toujours divisées équitablement.',
      formulaTitle: 'Formule Combinée Loyer + Charges',
      formulaCode: 'Part Totale = Part de Loyer + (Somme des Charges Actives ÷ Nombre de Colocataires)',
      formulaNotes: [
        'Seules les charges cochées avec un montant supérieur à 0 sont incluses.',
        'Séparer les charges évite que la taille d’une chambre n’augmente le coût du Wi-Fi ou de l’eau.',
        'RentDivider ajuste tout écart d’arrondi de 1 centime sur le dernier colocataire.',
      ],
      example: GUIDE_DATA.fr.examples[3],
      whenToUseTitle: 'Bonnes Pratiques pour les Charges',
      whenToUsePoints: [
        'Listez vos factures mensuelles (Électricité & Gaz, Wi-Fi, Eau) à l’étape 3.',
        'Décochez toute charge déjà incluse dans le loyer du propriétaire.',
        'Exportez le tableau complet en PDF ou CSV pour le suivi de la colocation.',
      ],
      faqs: [
        {
          question: 'Pourquoi les charges sont-elles divisées à parts égales même si les chambres diffèrent ?',
          answer: 'Les charges comme internet, l’eau ou les ordures correspondent à une consommation commune et non à la taille des chambres.',
        },
        {
          question: 'Puis-je ignorer les charges si elles sont comprises dans le loyer ?',
          answer: 'Oui. À l’étape 3, cliquez sur « Ignorer les charges » ou décochez chaque ligne.',
        },
      ],
    },
    de: {
      slug: 'rent-and-utilities-split',
      metaTitle: 'Miete und Nebenkosten Fair Teilen | RentDivider',
      metaDesc: 'Erfahre, wie man Kaltmiete und gemeinsame Nebenkosten (Strom, Gas, WLAN, Wasser) fair in der WG aufteilt – inklusive Rechenbeispiel.',
      breadcrumb: 'Miete & Nebenkosten',
      h1: 'Kaltmiete und Gemeinsame Nebenkosten Fair Aufteilen',
      directAnswer:
        'RentDivider trennt Kaltmiete und gemeinsame Nebenkosten: Die Kaltmiete lässt sich gleichmäßig, nach Zimmergröße oder nach Ausstattung aufteilen, während aktive Nebenkosten (Strom, Gas, WLAN, Wasser) immer zu gleichen Teilen geteilt werden.',
      formulaTitle: 'Kombinierte Formel: Miete + Nebenkosten',
      formulaCode: 'Gesamtanteil = Mietanteil + (Summe aktiver Nebenkosten ÷ Anzahl Mitbewohner)',
      formulaNotes: [
        'Nur aktivierte Nebenkosten mit einem Betrag über 0 werden eingerechnet.',
        'Durch die Trennung verteuern Zimmer-Extras nicht den Anteil an Internet oder Wasser.',
        'Etwaige 1-Cent-Rundungsdifferenzen gleicht RentDivider beim letzten Mitbewohner aus.',
      ],
      example: GUIDE_DATA.de.examples[3],
      whenToUseTitle: 'Tipps für Gemeinsame Nebenkosten',
      whenToUsePoints: [
        'Erfasse monatliche Posten (Strom & Gas, WLAN, Wasser) in Schritt 3 des Rechners.',
        'Deaktiviere Nebenkosten, die bereits in der Warmmiete enthalten sind.',
        'Exportiere die Gesamttabelle als PDF oder CSV für eure WG-Unterlagen.',
      ],
      faqs: [
        {
          question: 'Warum teilt RentDivider Nebenkosten immer gleichmäßig auf?',
          answer: 'Internet, Wasser und Gemeinschaftsstrom entstehen durch gemeinsamen Verbrauch, nicht durch die Größe einzelner Schlafzimmer.',
        },
        {
          question: 'Kann ich Nebenkosten überspringen, wenn sie in der Miete enthalten sind?',
          answer: 'Ja. Klicke in Schritt 3 auf „Nebenkosten überspringen“ oder deaktiviere einzelne Posten.',
        },
      ],
    },
    hi: {
      slug: 'rent-and-utilities-split',
      metaTitle: 'किराया और साझा खर्चे विभाजन गाइड | RentDivider',
      metaDesc: 'रूममेट्स के बीच मासिक किराया और साझा बिल (बिजली, गैस, वाई-फाई, पानी) सही तरीके से बांटने का तरीका और उदाहरण देखें।',
      breadcrumb: 'किराया और साझा खर्चे',
      h1: 'रूममेट्स के बीच किराया और साझा खर्चे कैसे बांटें',
      directAnswer:
        'RentDivider मूल किराए को साझा उपयोगिता बिलों से अलग रखता है: मूल किराया बराबर, कमरे के आकार या सुविधाओं से बांटा जा सकता है, जबकि सक्रिय साझा खर्चे (बिजली, गैस, वाई-फाई, पानी) हमेशा सभी रूममेट्स में बराबर बंटते हैं।',
      formulaTitle: 'किराया + साझा खर्चे सूत्र',
      formulaCode: 'कुल हिस्सा = मूल किराया हिस्सा + (सक्रिय साझा खर्चे ÷ रूममेट्स की संख्या)',
      formulaNotes: [
        'केवल वे खर्चे जोड़े जाते हैं जो सक्रिय (चेक किए हुए) हैं और जिनकी राशि 0 से अधिक है।',
        'खर्चों को अलग रखने से बड़े कमरे या निजी बाथरूम का असर वाई-फाई या बिजली बिल पर नहीं पड़ता।',
        '1 पैसे/सेंट का कोई भी राउंडिंग अंतर अंतिम रूममेट में समायोजित हो जाता है।',
      ],
      example: GUIDE_DATA.hi.examples[3],
      whenToUseTitle: 'साझा बिल बांटने के सही तरीके',
      whenToUsePoints: [
        'चरण 3 में मासिक बिल (बिजली-गैस, वाई-फाई, पानी) जोड़ें।',
        'यदि कोई बिल मकान मालिक के किराए में पहले से शामिल है तो उसे अनचेक करें।',
        'मासिक रिकॉर्ड के लिए संयुक्त तालिका को PDF या CSV के रूप में डाउनलोड करें।',
      ],
      faqs: [
        {
          question: 'कमरे अलग आकार के होने पर भी साझा खर्चे बराबर क्यों बंटते हैं?',
          answer: 'इंटरनेट, पानी और साझा बिजली का उपयोग सभी घरवाले मिलकर करते हैं, इसका संबंध कमरे के आकार से नहीं होता।',
        },
        {
          question: 'यदि बिजली या पानी किराए में शामिल है तो क्या मैं खर्चे छोड़ सकता हूँ?',
          answer: 'हाँ। चरण 3 में "खर्चे छोड़ें" पर क्लिक करें या अलग-अलग बिलों को अनचेक कर दें।',
        },
      ],
    },
  },
};

import type { Language } from './i18n';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSectionCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: FAQItem[];
}

export const FAQS_BY_LANG: Record<Language, FAQSectionCopy> = {
  en: {
    eyebrow: 'Fairness Guide',
    heading: 'Frequently Asked Questions',
    subtitle: 'Click any question below to expand the answer.',
    items: [
      {
        question: 'How does RentDivider calculate rent for a master bedroom with a private bathroom?',
        answer:
          'RentDivider uses a weighted scoring formula combining room size (40%), private bathroom (25%), walk-in closet (15%), private balcony (10%), and garage spot (10%). Each roommate pays a share of total rent proportional to their room score.',
      },
      {
        question: 'When is an equal rent split not appropriate?',
        answer:
          'An equal split works best when bedrooms are comparable in size and features. When one room is significantly larger or includes a private bath, balcony, or parking spot, a room-size or amenity-weighted split reflects those differences.',
      },
      {
        question: 'How should shared utilities and expenses be split?',
        answer:
          'Shared utilities such as electricity, gas, internet, and water are divided equally among all roommates in RentDivider. Keeping utilities separate ensures bedroom amenities only affect base rent.',
      },
      {
        question: 'Can I save and share our rent split with my roommates?',
        answer:
          'Yes. RentDivider generates a shareable URL that encodes your setup in the link hash without requiring an account. You can also copy a formatted chat summary, download a CSV file, or export a PDF report.',
      },
      {
        question: 'How do you split rent 60/40 or by room size?',
        answer:
          'In Room-Size mode, RentDivider divides each bedroom’s square footage by the total bedroom square footage. For example, in a $3,000 apartment with a 240 sq ft and a 160 sq ft bedroom, the split is 60% ($1,800) and 40% ($1,200).',
      },
      {
        question: 'How do roommates decide which rent split method to use?',
        answer:
          'Measure each bedroom’s square footage, list any private amenities (private bath, walk-in closet, balcony, garage), and compare the Equal, Room-Size, and Advanced Perks results together as a neutral baseline.',
      },
      {
        question: 'What is the formula for calculating rent by room size?',
        answer:
          'The room-size formula is: Roommate Rent = Total Rent × (Room Sq Ft ÷ Total Bedroom Sq Ft). In Advanced Perks mode, RentDivider adds fixed amenity points to the room score before dividing total rent.',
      },
    ],
  },

  es: {
    eyebrow: 'Guía de Equidad',
    heading: 'Preguntas Frecuentes',
    subtitle: 'Haz clic en cualquier pregunta para ver la respuesta.',
    items: [
      {
        question: '¿Cómo calcula RentDivider el alquiler para un dormitorio principal con baño privado?',
        answer:
          'RentDivider aplica una fórmula ponderada fija que combina tamaño de habitación (40%), baño privado (25%), vestidor (15%), balcón privado (10%) y plaza de garaje (10%). Cada compañero paga según su proporción de puntuación.',
      },
      {
        question: '¿Cuándo no conviene dividir el alquiler a partes iguales?',
        answer:
          'La división igual funciona mejor cuando todos los dormitorios son similares. Cuando una habitación es mucho más grande o tiene baño privado, balcón o garaje, el reparto por tamaño o por ventajas refleja mejor esas diferencias.',
      },
      {
        question: '¿Cómo se reparten los gastos y servicios compartidos?',
        answer:
          'Los servicios compartidos como electricidad, gas, internet y agua se dividen en partes iguales entre todos los compañeros en RentDivider, manteniendo el alquiler base separado de los suministros.',
      },
      {
        question: '¿Puedo guardar y compartir el desglose con mis compañeros?',
        answer:
          'Sí. RentDivider genera un enlace compartible que guarda tu configuración en el hash de la URL sin necesidad de crear una cuenta. También puedes copiar un resumen para chat o descargar un informe en CSV o PDF.',
      },
      {
        question: '¿Cómo se calcula un reparto 60/40 o por tamaño de habitación?',
        answer:
          'En modo Tamaño de Habitación, RentDivider divide la superficie de cada cuarto entre la superficie total. Por ejemplo, en un piso de $3,000 con habitaciones de 240 y 160 pies², el reparto es 60% ($1,800) y 40% ($1,200).',
      },
      {
        question: '¿Cómo decidir qué método de reparto usar?',
        answer:
          'Mide la superficie de cada dormitorio, anota las ventajas privadas (baño, vestidor, balcón, garaje) y compara juntos los resultados de División Igual, Tamaño y Ventajas Avanzadas como base neutral.',
      },
      {
        question: '¿Cuál es la fórmula para calcular el alquiler por tamaño de habitación?',
        answer:
          'La fórmula por tamaño es: Alquiler = Alquiler Total × (Superficie de la Habitación ÷ Superficie Total). En modo Ventajas Avanzadas, se suman puntuaciones fijas por comodidades antes de repartir el total.',
      },
    ],
  },

  fr: {
    eyebrow: 'Guide d’Équité',
    heading: 'Questions Fréquentes',
    subtitle: 'Cliquez sur une question ci-dessous pour afficher la réponse.',
    items: [
      {
        question: 'Comment RentDivider calcule-t-il le loyer d’une suite avec salle de bain privée ?',
        answer:
          'RentDivider utilise une formule pondérée fixe combinant surface de chambre (40 %), salle de bain privée (25 %), dressing (15 %), balcon privé (10 %) et place de garage (10 %). Chaque colocataire paie proportionnellement au score de sa chambre.',
      },
      {
        question: 'Quand le partage égal du loyer est-il inadapté ?',
        answer:
          'Le partage égal convient lorsque les chambres sont similaires. Lorsqu’une chambre est nettement plus grande ou dispose d’une salle de bain privée, d’un balcon ou d’un garage, une répartition par surface ou équipements reflète ces écarts.',
      },
      {
        question: 'Comment sont réparties les charges partagées ?',
        answer:
          'Les charges partagées (électricité, gaz, internet, eau) sont divisées à parts égales entre tous les colocataires dans RentDivider, afin que les équipements privés n’influencent que le loyer de base.',
      },
      {
        question: 'Puis-je sauvegarder et partager la répartition avec mes colocataires ?',
        answer:
          'Oui. RentDivider génère un lien partageable contenant votre configuration dans le hash de l’URL, sans compte requis. Vous pouvez aussi copier un résumé texte ou exporter en CSV et PDF.',
      },
      {
        question: 'Comment obtenir une répartition 60/40 ou proportionnelle à la surface ?',
        answer:
          'En mode Taille de Chambre, RentDivider divise la surface de chaque chambre par la surface totale. Pour un logement à 3 000 € avec deux chambres de 240 et 160 pieds², le résultat est 60 % (1 800 €) et 40 % (1 200 €).',
      },
      {
        question: 'Comment choisir la bonne méthode de répartition ?',
        answer:
          'Mesurez la surface de chaque chambre, listez les équipements privés (salle de bain, dressing, balcon, garage) et comparez ensemble les modes Part Égale, Taille de Chambre et Avantages Évolués.',
      },
      {
        question: 'Quelle est la formule pour calculer le loyer selon la taille des chambres ?',
        answer:
          'La formule proportionnelle à la surface est : Loyer = Loyer Total × (Surface de la Chambre ÷ Surface Totale). En mode Avantages Évolués, des points fixes d’équipements s’ajoutent avant le partage.',
      },
    ],
  },

  de: {
    eyebrow: 'Fairness-Guide',
    heading: 'Häufig Gestellte Fragen',
    subtitle: 'Klicke auf eine Frage, um die Antwort anzuzeigen.',
    items: [
      {
        question: 'Wie berechnet RentDivider die Miete für ein Hauptzimmer mit eigenem Bad?',
        answer:
          'RentDivider nutzt eine feste gewichtete Formel aus Zimmergröße (40 %), eigenem Bad (25 %), begehbarem Schrank (15 %), eigenem Balkon (10 %) und Garagenstellplatz (10 %). Jeder Mitbewohner zahlt anteilig nach dem Zimmerscore.',
      },
      {
        question: 'Wann ist eine gleiche Mietaufteilung nicht sinnvoll?',
        answer:
          'Eine gleiche Aufteilung passt bei gleichwertigen Zimmern. Ist ein Zimmer deutlich größer oder bietet eigenes Bad, Balkon oder Garage, bildet eine Flächen- oder Ausstattungsgewichtung diese Unterschiede ab.',
      },
      {
        question: 'Wie werden gemeinsame Nebenkosten aufgeteilt?',
        answer:
          'Gemeinsame Nebenkosten wie Strom, Gas, Internet und Wasser werden in RentDivider gleichmäßig auf alle Mitbewohner aufgeteilt, sodass Zimmer-Extras nur die Kaltmiete beeinflussen.',
      },
      {
        question: 'Kann ich unsere Mietaufteilung speichern und teilen?',
        answer:
          'Ja. RentDivider erzeugt ohne Anmeldung einen teilbaren Link mit deiner Konfiguration im URL-Hash. Außerdem kannst du eine Textzusammenfassung kopieren oder CSV- und PDF-Berichte herunterladen.',
      },
      {
        question: 'Wie funktioniert eine 60/40-Aufteilung nach Zimmergröße?',
        answer:
          'Im Modus Zimmergröße teilt RentDivider die Fläche jedes Zimmers durch die Gesamtfläche. Bei 3.000 € Miete mit 240 und 160 sq ft ergibt sich exakt 60 % (1.800 €) zu 40 % (1.200 €).',
      },
      {
        question: 'Wie entscheiden Mitbewohner die passende Methode?',
        answer:
          'Messt alle Zimmergrößen, notiert private Extras (eigenes Bad, Schrank, Balkon, Garage) und vergleicht die Ergebnisse von Gleicher Aufteilung, Zimmergröße und Erweiterten Extras gemeinsam.',
      },
      {
        question: 'Welche Formel gilt für die Mietaufteilung nach Zimmergröße?',
        answer:
          'Die Formel lautet: Mietanteil = Gesamtmiete × (Zimmerfläche ÷ Gesamte Zimmerfläche). Im Modus Erweiterte Extras fließen zusätzlich feste Ausstattungspunkte in den Zimmerscore ein.',
      },
    ],
  },

  hi: {
    eyebrow: 'निष्पक्षता गाइड',
    heading: 'अक्सर पूछे जाने वाले सवाल (FAQ)',
    subtitle: 'उत्तर देखने के लिए नीचे किसी भी प्रश्न पर क्लिक करें।',
    items: [
      {
        question: 'RentDivider निजी बाथरूम वाले मास्टर बेडरूम का किराया कैसे निकालता है?',
        answer:
          'RentDivider एक निश्चित भारित सूत्र का उपयोग करता है जिसमें कमरे का आकार (40%), निजी बाथरूम (25%), बड़ा अलमारी (15%), निजी बाल्कनी (10%) और गैराज पार्किंग (10%) शामिल हैं। हर रूममेट अपने कमरे के स्कोर के अनुपात में भुगतान करता है।',
      },
      {
        question: 'किराए को बराबर बांटना कब उपयुक्त नहीं होता?',
        answer:
          'बराबर विभाजन तब सही रहता है जब सभी कमरे आकार और सुविधाओं में समान हों। जब एक कमरा काफी बड़ा हो या उसमें निजी बाथरूम, बाल्कनी या पार्किंग हो, तो कमरा-आकार या सुविधा-आधारित विभाजन उन अंतरों को दर्शाता है।',
      },
      {
        question: 'बिजली, पानी और वाई-फाई जैसे साझा खर्चों को कैसे बांटा जाता है?',
        answer:
          'RentDivider में बिजली, गैस, इंटरनेट और पानी जैसे साझा खर्चे सभी रूममेट्स में बराबर बांटे जाते हैं। इन्हें अलग रखने से कमरे की निजी सुविधाएं केवल मूल किराए को प्रभावित करती हैं।',
      },
      {
        question: 'क्या मैं किराया विभाजन को सेव और शेयर कर सकता हूँ?',
        answer:
          'हाँ। RentDivider बिना अकाउंट के एक शेयर करने योग्य लिंक बनाता है जिसमें आपकी सेटिंग URL हैश में सुरक्षित रहती है। आप चैट सारांश कॉपी कर सकते हैं या CSV और PDF रिपोर्ट डाउनलोड कर सकते हैं।',
      },
      {
        question: 'कमरे के आकार के अनुसार 60/40 किराया विभाजन कैसे निकालें?',
        answer:
          'कमरा आकार मोड में RentDivider हर कमरे के वर्ग फीट को कुल वर्ग फीट से भाग देता है। उदाहरण के लिए ₹3,000 के फ्लैट में 240 और 160 वर्ग फीट के कमरों पर हिस्सा 60% (₹1,800) और 40% (₹1,200) बनता है।',
      },
      {
        question: 'रूममेट्स सही विभाजन तरीका कैसे चुनें?',
        answer:
          'हर कमरे का क्षेत्रफल मापें, निजी सुविधाएं (निजी बाथरूम, अलमारी, बाल्कनी, गैराज) नोट करें और बराबर, कमरा आकार तथा विशेष सुविधा मोड के परिणामों की तुलना साथ में करें।',
      },
      {
        question: 'कमरे के आकार के अनुसार किराया निकालने का सूत्र क्या है?',
        answer:
          'कमरा आकार सूत्र है: किराया हिस्सा = कुल किराया × (कमरा वर्ग फीट ÷ कुल कमरे वर्ग फीट)। विशेष सुविधा मोड में कुल किराया बांटने से पहले निश्चित सुविधा अंक भी जोड़े जाते हैं।',
      },
    ],
  },
};

export function getFaqs(lang: string = 'en'): FAQSectionCopy {
  return FAQS_BY_LANG[(lang as Language)] || FAQS_BY_LANG.en;
}

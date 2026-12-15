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
    subtitle: 'Click any question below to expand the answer dropdown.',
    items: [
      {
        question: 'How does RentDivider calculate fair rent for master bedrooms with private bathrooms?',
        answer:
          "RentDivider uses a multi-factor weighting algorithm. It weighs bedroom square footage alongside room feature scores (private bathroom, walk-in closet, private balcony, garage parking). You can adjust factor weight sliders to reflect your group's priorities.",
      },
      {
        question: 'Why is an equal rent split often unfair?',
        answer:
          'An equal split assumes all rooms are identical. If one roommate gets a 250 sq ft master suite with a private bath while another gets a 120 sq ft room with a shared bath, paying equal rent creates resentment. RentDivider calculates the mathematical value of each perk.',
      },
      {
        question: 'How should shared utilities and expenses be handled?',
        answer:
          'Utilities (electricity, gas, internet, water) represent shared consumption and should be divided equally among all housemates. RentDivider lets you list utilities separately so room amenities affect rent while utilities remain cleanly divided.',
      },
      {
        question: 'Can I save and share our rent split with my roommates?',
        answer:
          'Yes! RentDivider generates a 1-click shareable URL that encodes your exact setup directly into the link hash — no signups or accounts required. You can also copy a formatted text message or download a CSV spreadsheet.',
      },
      {
        question: 'How to split rent 60/40?',
        answer:
          'A 60/40 rent split is commonly used when one roommate occupies a significantly larger master suite or when a couple shares a room. In a $3,000/mo apartment, Roommate A pays 60% ($1,800) and Roommate B pays 40% ($1,200). Use our percentage breakdown to review custom ratios.',
      },
      {
        question: 'How to calculate 2.5 monthly rent?',
        answer:
          'To calculate 2.5 times monthly rent (standard income requirement for leasing), multiply total monthly rent by 2.5. For example, if monthly rent is $2,000, the required household gross monthly income is $5,000 ($2,000 × 2.5).',
      },
      {
        question: 'How to decide rent split?',
        answer:
          'To decide a rent split fairly, start by measuring individual room square footages, cataloging private amenities (private bath, balcony, parking), and using a neutral mathematical baseline that everyone can review together.',
      },
      {
        question: 'What is the formula for calculating rent?',
        answer:
          'The room size rent split formula is: Roommate Rent = Total Rent × (Personal Room Sq Ft ÷ Total Bedroom Sq Ft). In advanced multi-factor mode, amenity value points (bathrooms, parking, closets) are added to the room score before dividing total rent.',
      },
    ],
  },

  es: {
    eyebrow: 'Guía de Equidad',
    heading: 'Preguntas Frecuentes',
    subtitle: 'Haz clic en cualquier pregunta para ver la respuesta completa.',
    items: [
      {
        question: '¿Cómo calcula RentDivider el alquiler justo para habitaciones principales con baño privado?',
        answer:
          'RentDivider utiliza un algoritmo ponderado multifactorial que combina los metros o pies cuadrados de cada habitación con sus características privadas (baño privado, vestidor, balcón privado y plaza de garaje) para asignar una proporción justa.',
      },
      {
        question: '¿Por qué dividir el alquiler a partes iguales suele ser injusto?',
        answer:
          'Una división igualitaria supone que todas las habitaciones son idénticas. Si un compañero tiene una suite principal amplia con baño privado y otro una habitación pequeña con baño compartido, pagar lo mismo genera conflictos. RentDivider cuantifica objetivamente cada ventaja.',
      },
      {
        question: '¿Cómo se deben dividir los gastos y servicios compartidos?',
        answer:
          'Los servicios (electricidad, gas, internet, agua) representan consumo compartido y suelen dividirse en partes iguales entre todos los compañeros. RentDivider te permite añadir los servicios por separado para que las ventajas de la habitación solo afecten al alquiler base.',
      },
      {
        question: '¿Puedo guardar y compartir el desglose con mis compañeros de piso?',
        answer:
          '¡Sí! RentDivider genera un enlace directo con un solo clic que guarda toda tu configuración en la URL, sin necesidad de registro. También puedes copiar un resumen formateado para WhatsApp o descargar un archivo CSV o PDF.',
      },
      {
        question: '¿Cómo dividir el alquiler 60/40?',
        answer:
          'Una división 60/40 se usa habitualmente cuando un compañero ocupa una habitación mucho más grande o cuando una pareja comparte cuarto. En un piso de $3,000 al mes, una persona paga el 60% ($1,800) y la otra el 40% ($1,200). Nuestro desglose porcentual muestra estas proporciones al instante.',
      },
      {
        question: '¿Cómo calcular 2.5 veces el alquiler mensual?',
        answer:
          'Para calcular 2.5 veces el alquiler mensual (requisito habitual de ingresos para alquilar), multiplica el alquiler mensual total por 2.5. Por ejemplo, si el alquiler es de $2,000, el ingreso bruto mensual requerido es de $5,000 ($2,000 × 2.5).',
      },
      {
        question: '¿Cómo decidir cómo repartir el alquiler?',
        answer:
          'Para decidir un reparto justo, mide primero la superficie de cada habitación, anota las comodidades privadas (baño, balcón, garaje) y utiliza una base matemática transparente que todos puedan revisar juntos.',
      },
      {
        question: '¿Cuál es la fórmula para calcular el alquiler por tamaño de habitación?',
        answer:
          'La fórmula por tamaño es: Alquiler del Compañero = Alquiler Total × (Superficie de su Habitación ÷ Superficie Total de Habitaciones). En el modo avanzado, se suman puntos ponderados por comodidades privadas antes de repartir el total.',
      },
    ],
  },

  fr: {
    eyebrow: 'Guide d’Équité',
    heading: 'Questions Fréquentes',
    subtitle: 'Cliquez sur une question ci-dessous pour afficher la réponse.',
    items: [
      {
        question: 'Comment RentDivider calcule-t-il un loyer équitable pour une suite parentale avec salle de bain privée ?',
        answer:
          'RentDivider utilise un algorithme pondéré multifactoriel qui combine la surface de chaque chambre avec ses équipements privés (salle de bain privée, dressing, balcon privé, place de parking) afin d’établir une répartition transparente.',
      },
      {
        question: 'Pourquoi un partage égal du loyer est-il souvent injuste ?',
        answer:
          'Un partage égal suppose que toutes les chambres se valent. Si un colocataire bénéficie d’une grande suite avec salle de bain privée tandis qu’un autre occupe une petite chambre avec salle de bain partagée, payer le même loyer crée des tensions.',
      },
      {
        question: 'Comment gérer les charges et factures partagées ?',
        answer:
          'Les charges (électricité, gaz, internet, eau) correspondent à une consommation commune et sont généralement partagées à parts égales. RentDivider sépare les charges du loyer de base afin que seuls les équipements de la chambre influencent le loyer.',
      },
      {
        question: 'Puis-je sauvegarder et partager la répartition avec mes colocataires ?',
        answer:
          'Oui ! RentDivider génère en un clic un lien partageable contenant votre configuration exacte, sans inscription requise. Vous pouvez aussi copier un résumé prêt pour WhatsApp ou télécharger un fichier CSV ou PDF.',
      },
      {
        question: 'Comment répartir un loyer en 60/40 ?',
        answer:
          'Une répartition 60/40 est courante lorsqu’un colocataire occupe une chambre nettement plus grande ou qu’un couple partage une chambre. Pour un appartement à 3 000 €/mois, l’un paie 60 % (1 800 €) et l’autre 40 % (1 200 €).',
      },
      {
        question: 'Comment calculer 2,5 fois le loyer mensuel ?',
        answer:
          'Pour calculer 2,5 fois le loyer mensuel (critère courant de solvabilité), multipliez le loyer total par 2,5. Par exemple, pour un loyer de 2 000 €, le revenu mensuel brut requis est de 5 000 € (2 000 € × 2,5).',
      },
      {
        question: 'Comment décider de la répartition du loyer en colocation ?',
        answer:
          'Pour décider équitablement, mesurez la surface de chaque chambre, listez les avantages privés (salle de bain, balcon, garage) et appuyez-vous sur une base mathématique neutre que tout le monde peut consulter.',
      },
      {
        question: 'Quelle est la formule pour calculer le loyer selon la taille des chambres ?',
        answer:
          'La formule proportionnelle à la surface est : Loyer du Colocataire = Loyer Total × (Surface de sa Chambre ÷ Surface Totale des Chambres). En mode avancé, des points d’équipements privés sont ajoutés au score de la chambre.',
      },
    ],
  },

  de: {
    eyebrow: 'Fairness-Guide',
    heading: 'Häufig Gestellte Fragen',
    subtitle: 'Klicke auf eine Frage, um die vollständige Antwort anzuzeigen.',
    items: [
      {
        question: 'Wie berechnet RentDivider eine faire Miete für größere Zimmer mit eigenem Bad?',
        answer:
          'RentDivider nutzt einen gewichteten Multi-Faktor-Algorithmus. Er kombiniert die Zimmergröße mit privaten Ausstattungsmerkmalen (eigenes Bad, begehbarer Kleiderschrank, eigener Balkon, Garagenstellplatz), um eine faire Aufteilung zu ermitteln.',
      },
      {
        question: 'Warum ist eine exakt gleiche Mietaufteilung oft unfair?',
        answer:
          'Eine gleiche Aufteilung setzt voraus, dass alle Zimmer identisch sind. Wenn ein Mitbewohner ein großes Zimmer mit eigenem Bad nutzt und ein anderer ein kleines Zimmer mit Gemeinschaftsbad hat, sorgt eine gleiche Miete schnell für Unzufriedenheit.',
      },
      {
        question: 'Wie sollten gemeinsame Nebenkosten aufgeteilt werden?',
        answer:
          'Nebenkosten (Strom, Gas, Internet, Wasser) werden gemeinsam verbraucht und in der Regel zu gleichen Teilen auf alle Bewohner aufgeteilt. In RentDivider werden Nebenkosten getrennt erfasst, sodass Zimmer-Extras nur die Kaltmiete beeinflussen.',
      },
      {
        question: 'Kann ich unsere Mietaufteilung speichern und mit Mitbewohnern teilen?',
        answer:
          'Ja! RentDivider erstellt mit einem Klick einen teilbaren Link, der deine Konfiguration direkt in der URL speichert — ganz ohne Registrierung. Außerdem kannst du eine Textzusammenfassung kopieren oder CSV bzw. PDF herunterladen.',
      },
      {
        question: 'Wie funktioniert eine 60/40-Mietaufteilung?',
        answer:
          'Eine 60/40-Aufteilung wird häufig genutzt, wenn ein Zimmer deutlich größer ist oder ein Paar ein Zimmer teilt. Bei 3.000 € Gesamtmiete zahlt Person A 60 % (1.800 €) und Person B 40 % (1.200 €).',
      },
      {
        question: 'Wie berechnet man das 2,5-Fache der Monatsmiete?',
        answer:
          'Um das 2,5-Fache der Monatsmiete (übliche Einkommensvorgabe bei Wohnungsbewerbungen) zu berechnen, multipliziere die Gesamtmiete mit 2,5. Bei 2.000 € Miete liegt das benötigte Bruttohaushaltseinkommen bei 5.000 € (2.000 € × 2,5).',
      },
      {
        question: 'Wie entscheidet man eine faire Mietaufteilung?',
        answer:
          'Miss zunächst die Fläche jedes Zimmers, erfasse private Extras (eigenes Bad, Balkon, Stellplatz) und nutze eine neutrale mathematische Berechnungsgrundlage, die alle Mitbewohner gemeinsam nachvollziehen können.',
      },
      {
        question: 'Welche Formel wird zur Mietberechnung verwendet?',
        answer:
          'Die Formel nach Zimmergröße lautet: Mietanteil = Gesamtmiete × (Eigene Zimmerfläche ÷ Gesamte Zimmerfläche). Im Modus für erweiterte Extras fließen zusätzlich Punkte für private Ausstattung in den Zimmerscore ein.',
      },
    ],
  },

  hi: {
    eyebrow: 'निष्पक्षता गाइड',
    heading: 'अक्सर पूछे जाने वाले सवाल (FAQ)',
    subtitle: 'पूरा उत्तर देखने के लिए नीचे किसी भी प्रश्न पर क्लिक करें।',
    items: [
      {
        question: 'RentDivider निजी बाथरूम वाले मास्टर बेडरूम के लिए सही किराया कैसे निकालता है?',
        answer:
          'RentDivider एक मल्टी-फैक्टर वेटेड एल्गोरिदम का उपयोग करता है। यह कमरे के क्षेत्रफल (वर्ग फीट) के साथ निजी सुविधाओं (निजी बाथरूम, बड़ा अलमारी, निजी बाल्कनी, गैराज पार्किंग) के स्कोर को जोड़कर निष्पक्ष हिस्सा तय करता है।',
      },
      {
        question: 'किराए को हमेशा बराबर बांटना अनुचित क्यों हो सकता है?',
        answer:
          'बराबर विभाजन मानता है कि सभी कमरे एक जैसे हैं। यदि एक रूममेट को निजी बाथरूम वाला बड़ा कमरा मिले और दूसरे को साझा बाथरूम वाला छोटा कमरा, तो बराबर किराया देना विवाद पैदा कर सकता है। RentDivider हर सुविधा का गणितीय मूल्य निकालता है।',
      },
      {
        question: 'बिजली, पानी और वाई-फाई जैसे साझा खर्चों को कैसे बांटना चाहिए?',
        answer:
          'बिजली, गैस, इंटरनेट और पानी साझा उपयोग के खर्चे हैं, इसलिए इन्हें सभी रूममेट्स में बराबर बांटा जाना चाहिए। RentDivider में आप उपयोगिता खर्चे अलग से जोड़ सकते हैं ताकि कमरे की सुविधाएं केवल मूल किराए को प्रभावित करें।',
      },
      {
        question: 'क्या मैं किराया विभाजन को सेव करके अपने रूममेट्स के साथ शेयर कर सकता हूँ?',
        answer:
          'हाँ! RentDivider एक क्लिक में शेयर करने योग्य लिंक बनाता है जिसमें आपकी पूरी सेटिंग सुरक्षित रहती है — बिना किसी साइन-अप के। आप WhatsApp के लिए तैयार टेक्स्ट कॉपी कर सकते हैं या CSV और PDF डाउनलोड कर सकते हैं।',
      },
      {
        question: 'किराए को 60/40 के अनुपात में कैसे बांटें?',
        answer:
          'जब एक रूममेट के पास काफी बड़ा कमरा हो या कोई कपल एक कमरा साझा कर रहा हो, तब 60/40 विभाजन आम है। ₹30,000 के किराए में एक हिस्सा 60% (₹18,000) और दूसरा 40% (₹12,000) होता है। हमारा प्रतिशत चार्ट इसे तुरंत दिखाता है।',
      },
      {
        question: 'मासिक किराए का 2.5 गुना आय नियम कैसे निकालते हैं?',
        answer:
          'किराए पर घर लेते समय 2.5 गुना आय की शर्त जांचने के लिए कुल मासिक किराए को 2.5 से गुणा करें। उदाहरण के लिए, यदि किराया ₹20,000 है, तो आवश्यक कुल मासिक आय ₹50,000 (₹20,000 × 2.5) होगी।',
      },
      {
        question: 'रूममेट्स के बीच किराया तय करने का सबसे सही तरीका क्या है?',
        answer:
          'सबसे पहले हर कमरे का आकार (वर्ग फीट) मापें, निजी सुविधाओं (निजी बाथरूम, बाल्कनी, पार्किंग) की सूची बनाएं और एक पारदर्शी गणितीय आधार पर सभी की सहमति से किराया तय करें।',
      },
      {
        question: 'कमरे के आकार के अनुसार किराया निकालने का फॉर्मूला क्या है?',
        answer:
          'कमरे के आकार का फॉर्मूला है: रूममेट का किराया = कुल किराया × (कमरे का क्षेत्रफल ÷ सभी कमरों का कुल क्षेत्रफल)। विशेष सुविधा मोड में निजी बाथरूम, बाल्कनी और पार्किंग के अंक भी स्कोर में जोड़े जाते हैं।',
      },
    ],
  },
};

export function getFaqs(lang: string = 'en'): FAQSectionCopy {
  return FAQS_BY_LANG[(lang as Language)] || FAQS_BY_LANG.en;
}

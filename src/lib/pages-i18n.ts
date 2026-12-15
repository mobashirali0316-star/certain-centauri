import type { Language } from './i18n';

export interface PagesI18n {
  homeLabel: string;
  about: {
    metaTitle: string;
    metaDesc: string;
    breadcrumb: string;
    h1: string;
    subtitle: string;
    s1Title: string;
    s1P1: string;
    s1P2: string;
    s2Title: string;
    s2Intro: string;
    s2Bullets: { label: string; text: string }[];
    s2Outro: string;
    s3Title: string;
    s3Body: string;
    s4Title: string;
    s4BeforeLink: string;
    s4LinkText: string;
    s4AfterLink: string;
  };
  contact: {
    metaTitle: string;
    metaDesc: string;
    breadcrumb: string;
    h1: string;
    subtitle: string;
    directContact: string;
    emailSupport: string;
    website: string;
    responseTime: string;
    responseTimeText: string;
    quickHelp: string;
    linkFaq: string;
    linkAbout: string;
    linkPrivacy: string;
    sendMessageTitle: string;
    successTitle: string;
    successBody: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjects: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    sendingBtn: string;
    errName: string;
    errEmail: string;
    errMsg: string;
    errFail: string;
    errNetwork: string;
  };
  faqPage: {
    metaTitle: string;
    metaDesc: string;
    breadcrumbCalc: string;
    breadcrumbFaq: string;
    badge: string;
    h1: string;
    subtitle: string;
    s1Title: string;
    s1P1: string;
    s1P2: string;
    s2Title: string;
    s2Intro: string;
    s2Bullets: { label: string; text: string }[];
    s3Title: string;
    s3Body: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBtn: string;
  };
  privacy: {
    metaTitle: string;
    metaDesc: string;
    breadcrumb: string;
    h1: string;
    subtitle: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2P1: string;
    s2P2: string;
    s3Title: string;
    s3Body: string;
    s4Title: string;
    s4Body: string;
    s5Title: string;
    s5P1: string;
    s5P2: string;
    s5OptOutBefore: string;
    s5OptOutGoogle: string;
    s5OptOutOr: string;
    s5OptOutAbout: string;
    s6Title: string;
    s6BeforeLink: string;
    s6LinkText: string;
    s6AfterLink: string;
  };
  terms: {
    metaTitle: string;
    metaDesc: string;
    breadcrumb: string;
    h1: string;
    subtitle: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2Body: string;
    s3Title: string;
    s3Body: string;
    s4Title: string;
    s4Body: string;
    s5Title: string;
    s5Body: string;
    s6Title: string;
    s6BeforeLink: string;
    s6LinkText: string;
    s6AfterLink: string;
  };
  err404: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    h1: string;
    body: string;
    ctaHome: string;
    ctaFaq: string;
  };
  err500: {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    h1: string;
    body: string;
    ctaHome: string;
    ctaContact: string;
  };
}

export const PAGES_I18N: Record<Language, PagesI18n> = {
  en: {
    homeLabel: 'Home',
    about: {
      metaTitle: 'About Us — RentDivider Rent Split Calculator',
      metaDesc: 'Learn about RentDivider. Our mission is to make roommate rent splitting fair, transparent, and argument-free with zero signups.',
      breadcrumb: 'About Us',
      h1: 'About RentDivider',
      subtitle: 'Engineered to make roommate rent splitting fair, transparent, and argument-free.',
      s1Title: 'What is RentDivider?',
      s1P1: 'RentDivider is a free, web-based roommate rent split calculator built for tenants, housemates, and couples sharing rental apartments and homes.',
      s1P2: 'Our tool calculates fair rent contributions automatically using mathematical formulas based on bedroom square footage, private bathrooms, walk-in closets, balconies, dedicated parking spaces, and shared household utility expenses.',
      s2Title: 'Why RentDivider Exists: Equal Splits Are Often Unfair',
      s2Intro: 'When moving in together, many roommate groups default to simply dividing the total monthly rent by the number of occupants. While an equal split sounds simple, it is frequently unfair in real-world apartments:',
      s2Bullets: [
        { label: 'Disproportionate Room Sizes', text: 'One roommate gets a spacious 250 sq. ft. master bedroom while another gets a 110 sq. ft. guest room.' },
        { label: 'Exclusive Amenities', text: 'Master bedrooms often feature private ensuite bathrooms, walk-in closets, or direct balcony access that other roommates cannot use.' },
        { label: 'Parking Disparities', text: 'Paying equal rent when only one roommate gets a covered garage space creates friction.' },
      ],
      s2Outro: 'RentDivider solves this by establishing a neutral, mathematical baseline that factors in room size ratios and amenity perks so everyone pays for the exact value they receive.',
      s3Title: '100% Free with Zero Signup',
      s3Body: 'RentDivider is completely free to use. We do not require accounts, logins, passwords, or personal email registration. Your custom calculations are processed live in your browser, and results can be shared with housemates in one click.',
      s4Title: 'Have Questions or Feedback?',
      s4BeforeLink: 'We are constantly improving our algorithms. Visit our ',
      s4LinkText: 'Contact Page',
      s4AfterLink: ' to send feature suggestions or questions.',
    },
    contact: {
      metaTitle: 'Contact Us — RentDivider Support & Feedback',
      metaDesc: 'Contact RentDivider. Send feedback, feature requests, or inquiries regarding our free roommate rent split calculator.',
      breadcrumb: 'Contact Us',
      h1: 'Contact Support & Feedback',
      subtitle: 'Have questions, feedback, or feature suggestions for RentDivider? Send us a message below.',
      directContact: 'Direct Contact',
      emailSupport: 'Email Support',
      website: 'Website',
      responseTime: 'Response Time',
      responseTimeText: 'We typically respond within 24 hours.',
      quickHelp: 'Quick Help Links',
      linkFaq: 'Frequently Asked Questions',
      linkAbout: 'About our rent calculation formula',
      linkPrivacy: 'Read our Privacy Policy',
      sendMessageTitle: 'Send Us a Message',
      successTitle: 'Message Sent Successfully!',
      successBody: 'Thank you for contacting RentDivider. We have received your submission and will respond shortly.',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Alex Johnson',
      emailLabel: 'Your Email *',
      emailPlaceholder: 'alex@example.com',
      subjectLabel: 'Subject',
      subjects: [
        { value: 'General Feedback', label: 'General Feedback' },
        { value: 'Feature Request', label: 'Feature Request' },
        { value: 'Report an Issue', label: 'Report an Issue' },
        { value: 'Calculation Question', label: 'Calculation Question' },
      ],
      messageLabel: 'Message *',
      messagePlaceholder: 'Tell us how we can help...',
      submitBtn: 'Send Message',
      sendingBtn: 'Sending...',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errMsg: 'Please enter your message.',
      errFail: 'Failed to send message. Please try again or email mobashirali0316@gmail.com directly.',
      errNetwork: 'Network error. Please check your connection or email mobashirali0316@gmail.com directly.',
    },
    faqPage: {
      metaTitle: 'Rent Splitting Math Guide & FAQ — RentDivider',
      metaDesc: 'Comprehensive guide on how to calculate fair rent split between roommates. Learn about room size math, master bedroom weighting, and utility splits.',
      breadcrumbCalc: 'Calculator',
      breadcrumbFaq: 'Fairness Guide & FAQ',
      badge: 'Complete Guide',
      h1: 'The Science of Fair Roommate Rent Splitting',
      subtitle: 'Why splitting total rent equally leads to roommate conflict, how mathematical factor weighting works, and how to create a transparent agreement everyone respects.',
      s1Title: 'The Myth of the Equal Split',
      s1P1: 'When moving into a multi-bedroom apartment, many roommate groups default to simply taking the total rent and dividing it by the number of bedrooms. While simple, this approach almost always creates hidden resentment.',
      s1P2: 'Rarely are all bedrooms created equal. One roommate might enjoy a 250 sq ft master suite with an ensuite bath, walk-in closet, and private balcony, while another roommate lives in a 120 sq ft bedroom with a shared bath down the hall. Equal rent forces the occupant of the smaller room to subsidize the luxury features of the master suite.',
      s2Title: 'How Multi-Factor Weighting Works',
      s2Intro: 'RentDivider uses a weighted scoring algorithm that evaluates space and perks independently:',
      s2Bullets: [
        { label: 'Square Footage (Area)', text: 'Evaluates individual bedroom square footage relative to the apartment average.' },
        { label: 'Private Bathroom Access', text: 'Differentiates between a private ensuite bath, private detached bath, and shared bath.' },
        { label: 'Storage & Closet Size', text: 'Accounts for walk-in closets versus standard or minimal storage.' },
        { label: 'Parking & Balcony Access', text: 'Factoring in dedicated garage parking spaces, driveway access, or private outdoor balconies.' },
      ],
      s3Title: 'Handling Utilities vs Base Rent',
      s3Body: 'A common mistake is bundling variable utilities (electricity, water, internet, gas) into the room amenity calculation. Utilities represent shared consumption and should be divided equally among all housemates, while base rent should reflect physical room value.',
      ctaTitle: 'Ready to calculate your fair rent split?',
      ctaSubtitle: 'Zero signups required. Takes under 60 seconds.',
      ctaBtn: 'Open Rent Split Calculator',
    },
    privacy: {
      metaTitle: 'Privacy Policy — RentDivider',
      metaDesc: 'RentDivider Privacy Policy. Learn about our zero-signup, client-side data handling, Google Analytics, cookies, and AdSense disclosures.',
      breadcrumb: 'Privacy Policy',
      h1: 'Privacy Policy',
      subtitle: 'Last updated: July 20, 2026. Clear, transparent disclosures regarding data handling and privacy.',
      s1Title: '1. No Account or Signup Required',
      s1Body: 'At RentDivider (rentdivider.com), we prioritize user privacy. You do not need to register an account, log in, or provide personal identity information (such as your full name, email address, or telephone number) to access or use our rent split calculator.',
      s2Title: '2. Client-Side Data Storage & URL Hash Encoding',
      s2P1: 'All calculations — including rental amounts, bedroom square footage, amenity selections, and utility costs — are processed entirely within your web browser using client-side JavaScript.',
      s2P2: 'When you use our shareable URL feature, your input state is encoded strictly into the URL fragment hash (e.g., https://rentdivider.com/#calc=...). Because URL hash fragments stay in the browser and are never transmitted to server request headers, your custom calculation inputs are never stored on any remote database or web server.',
      s3Title: '3. Voluntary Personal Data Collection',
      s3Body: 'We do not collect personal data beyond what you voluntarily type into the calculator (such as roommate first names or room labels) for display purposes. This data remains on your device or within your generated share link.',
      s4Title: '4. Google Analytics & Web Tracking',
      s4Body: 'We may use Google Analytics to collect aggregate, anonymous website performance statistics (such as browser type, device category, page views, and country location). Google Analytics uses cookies to gather standard internet log information. This data helps us improve user experience and is not used to identify individual site visitors.',
      s5Title: '5. Google AdSense & Third-Party Cookies Disclosure',
      s5P1: 'RentDivider may display third-party advertisements in the future via Google AdSense or similar ad networks to support server hosting and development costs.',
      s5P2: "Third-party vendors, including Google, may use cookies to serve ads based on a user's prior visits to RentDivider or other websites. Google's use of advertising cookies enables it and its partners to serve personalized ads based on your visit to our site and/or other sites on the Internet.",
      s5OptOutBefore: 'Users may opt out of personalized advertising by visiting ',
      s5OptOutGoogle: 'Google Ad Settings',
      s5OptOutOr: ' or ',
      s5OptOutAbout: 'aboutads.info',
      s6Title: '6. Contact Us',
      s6BeforeLink: 'If you have questions regarding this Privacy Policy, please visit our ',
      s6LinkText: 'Contact Page',
      s6AfterLink: ' or send an email to mobashirali0316@gmail.com.',
    },
    terms: {
      metaTitle: 'Terms of Service — RentDivider',
      metaDesc: 'RentDivider Terms of Service. Disclaimers, liability limitations, and guidelines for using our free roommate rent split calculator.',
      breadcrumb: 'Terms of Service',
      h1: 'Terms of Service',
      subtitle: 'Last updated: July 20, 2026. Terms governing the use of RentDivider.',
      s1Title: '1. Educational & Estimation Purposes Only',
      s1Body: 'RentDivider is provided strictly "as is" for general informational and estimation purposes. The calculations, formulas, ratios, and breakdown summaries generated by our calculator are meant to serve as an informal budgeting tool for roommates.',
      s2Title: '2. Not Financial or Legal Advice',
      s2Body: 'RentDivider does not provide financial, real estate, accounting, or legal advice. Using this tool does not establish a professional-client relationship. The results generated do not constitute a legally binding lease agreement between roommates or landlords.',
      s3Title: '3. User Responsibility to Verify Calculations',
      s3Body: 'Users are solely responsible for independently verifying all mathematical figures, room measurements, amenity scores, and utility split allocations before entering into lease agreements, transferring money, or signing legally binding contracts.',
      s4Title: '4. No Warranty of Accuracy',
      s4Body: 'While we strive for maximum mathematical precision, RentDivider makes no warranties, express or implied, regarding the accuracy, completeness, reliability, or suitability of the calculations for any specific rental agreement or property layout.',
      s5Title: '5. Limitation of Liability',
      s5Body: 'To the fullest extent permitted by applicable law, RentDivider, its creators, operators, and affiliates shall not be liable for any direct, indirect, incidental, consequential, or roommate disputes or financial damages resulting from your use of, or inability to use, this calculator.',
      s6Title: '6. Questions & Contact',
      s6BeforeLink: 'For any inquiries regarding these terms, please contact us via our ',
      s6LinkText: 'Contact Page',
      s6AfterLink: ' or email mobashirali0316@gmail.com.',
    },
    err404: {
      metaTitle: '404: Page Not Found — RentDivider',
      metaDesc: 'The page you are looking for does not exist on RentDivider. Return to our free roommate rent split calculator.',
      badge: '404 Error',
      h1: 'Page Not Found',
      body: 'Sorry, the URL path you are trying to reach does not exist or may have been moved.',
      ctaHome: '← Go to Rent Split Calculator',
      ctaFaq: 'Fairness Guide & FAQ',
    },
    err500: {
      metaTitle: '500: Server Error — RentDivider',
      metaDesc: 'An unexpected error occurred on RentDivider. Return to our free roommate rent split calculator.',
      badge: '500 Server Error',
      h1: 'Something Went Wrong',
      body: 'An unexpected error occurred while processing this page. Please try refreshing or return to the calculator.',
      ctaHome: '← Return to Calculator',
      ctaContact: 'Report Error to Support',
    },
  },

  es: {
    homeLabel: 'Inicio',
    about: {
      metaTitle: 'Acerca de Nosotros — Calculadora RentDivider',
      metaDesc: 'Conoce RentDivider. Nuestra misión es hacer que el reparto del alquiler entre compañeros sea justo, transparente y sin discusiones, sin registros.',
      breadcrumb: 'Acerca de',
      h1: 'Sobre RentDivider',
      subtitle: 'Diseñado para hacer que dividir el alquiler entre compañeros sea justo, transparente y sin discusiones.',
      s1Title: '¿Qué es RentDivider?',
      s1P1: 'RentDivider es una calculadora web gratuita para dividir el alquiler entre compañeros de piso, diseñada para inquilinos, compañeros y parejas que comparten vivienda.',
      s1P2: 'Nuestra herramienta calcula automáticamente contribuciones justas mediante fórmulas matemáticas basadas en la superficie de cada habitación, baños privados, vestidores, balcones, plazas de garaje y gastos compartidos.',
      s2Title: 'Por Qué Existe RentDivider: La División Igualitaria Suele Ser Injusta',
      s2Intro: 'Al mudarse juntos, muchos compañeros dividen el alquiler total entre el número de ocupantes. Aunque parece sencillo, en la práctica suele ser injusto:',
      s2Bullets: [
        { label: 'Tamaños Desproporcionados', text: 'Un compañero ocupa una habitación principal amplia de 250 pies² mientras otro tiene un cuarto pequeño de 110 pies².' },
        { label: 'Comodidades Exclusivas', text: 'Las habitaciones principales suelen incluir baño privado en suite, vestidor o balcón propio que los demás no pueden usar.' },
        { label: 'Diferencias de Aparcamiento', text: 'Pagar el mismo alquiler cuando solo una persona disfruta de plaza de garaje cubierta genera conflictos.' },
      ],
      s2Outro: 'RentDivider resuelve esto estableciendo una base matemática neutral que pondera el tamaño de las habitaciones y las ventajas privadas para que cada uno pague por el valor real que recibe.',
      s3Title: '100% Gratis y Sin Registro Obligatorio',
      s3Body: 'RentDivider es completamente gratuito. No exigimos cuentas, contraseñas ni registro por correo para usar la calculadora. Los cálculos se procesan en tu navegador y puedes compartirlos en un clic.',
      s4Title: '¿Tienes Preguntas o Sugerencias?',
      s4BeforeLink: 'Mejoramos nuestros algoritmos continuamente. Visita nuestra ',
      s4LinkText: 'Página de Contacto',
      s4AfterLink: ' para enviarnos tus comentarios o dudas.',
    },
    contact: {
      metaTitle: 'Contacto — Soporte y Comentarios | RentDivider',
      metaDesc: 'Contacta con RentDivider. Envía comentarios, solicitudes de funciones o consultas sobre nuestra calculadora gratuita de alquiler.',
      breadcrumb: 'Contacto',
      h1: 'Soporte y Comentarios',
      subtitle: '¿Tienes preguntas, comentarios o sugerencias para RentDivider? Envíanos un mensaje abajo.',
      directContact: 'Contacto Directo',
      emailSupport: 'Soporte por Correo',
      website: 'Sitio Web',
      responseTime: 'Tiempo de Respuesta',
      responseTimeText: 'Normalmente respondemos en menos de 24 horas.',
      quickHelp: 'Enlaces Rápidos de Ayuda',
      linkFaq: 'Preguntas Frecuentes',
      linkAbout: 'Sobre nuestra fórmula de cálculo',
      linkPrivacy: 'Leer la Política de Privacidad',
      sendMessageTitle: 'Envíanos un Mensaje',
      successTitle: '¡Mensaje Enviado con Éxito!',
      successBody: 'Gracias por contactar con RentDivider. Hemos recibido tu mensaje y responderemos pronto.',
      nameLabel: 'Tu Nombre *',
      namePlaceholder: 'Carlos García',
      emailLabel: 'Tu Correo *',
      emailPlaceholder: 'carlos@ejemplo.com',
      subjectLabel: 'Asunto',
      subjects: [
        { value: 'General Feedback', label: 'Comentarios Generales' },
        { value: 'Feature Request', label: 'Solicitud de Función' },
        { value: 'Report an Issue', label: 'Reportar un Problema' },
        { value: 'Calculation Question', label: 'Duda sobre el Cálculo' },
      ],
      messageLabel: 'Mensaje *',
      messagePlaceholder: 'Cuéntanos cómo podemos ayudarte...',
      submitBtn: 'Enviar Mensaje',
      sendingBtn: 'Enviando...',
      errName: 'Por favor introduce tu nombre.',
      errEmail: 'Por favor introduce un correo electrónico válido.',
      errMsg: 'Por favor introduce tu mensaje.',
      errFail: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escribe directamente a mobashirali0316@gmail.com.',
      errNetwork: 'Error de red. Comprueba tu conexión o escribe a mobashirali0316@gmail.com.',
    },
    faqPage: {
      metaTitle: 'Guía Matemática y Preguntas Frecuentes — RentDivider',
      metaDesc: 'Guía completa sobre cómo calcular un reparto justo del alquiler entre compañeros según el tamaño de la habitación, extras y servicios.',
      breadcrumbCalc: 'Calculadora',
      breadcrumbFaq: 'Guía de Equidad y FAQ',
      badge: 'Guía Completa',
      h1: 'La Ciencia de Dividir el Alquiler de Forma Justa',
      subtitle: 'Por qué dividir a partes iguales genera conflictos, cómo funciona la ponderación matemática y cómo lograr un acuerdo transparente.',
      s1Title: 'El Mito de la División Igualitaria',
      s1P1: 'Al compartir un piso de varias habitaciones, muchos grupos dividen el alquiler total entre el número de dormitorios. Aunque es rápido, casi siempre genera malestar.',
      s1P2: 'Pocas habitaciones son idénticas. Una persona puede tener una suite amplia con baño privado y balcón, mientras otra ocupa un cuarto pequeño con baño compartido. Pagar igual obliga a quien tiene menos espacio a subvencionar las comodidades ajenas.',
      s2Title: 'Cómo Funciona la Ponderación Multifactorial',
      s2Intro: 'RentDivider utiliza un algoritmo ponderado que evalúa espacio y ventajas por separado:',
      s2Bullets: [
        { label: 'Superficie (Área)', text: 'Evalúa el tamaño de cada dormitorio respecto al promedio de la vivienda.' },
        { label: 'Acceso a Baño Privado', text: 'Distingue entre baño privado en suite, baño privado externo y baño compartido.' },
        { label: 'Almacenamiento y Armarios', text: 'Considera vestidores amplios frente a armarios estándar o reducidos.' },
        { label: 'Garaje y Balcón', text: 'Pondera plazas de garaje privadas o acceso exclusivo a balcón o terraza.' },
      ],
      s3Title: 'Servicios Compartidos vs. Alquiler Base',
      s3Body: 'Un error común es mezclar suministros variables (electricidad, agua, internet, gas) con las ventajas de cada habitación. Los servicios representan consumo común y deben repartirse por igual, mientras el alquiler base refleja el valor físico de cada cuarto.',
      ctaTitle: '¿Listo para calcular tu reparto justo?',
      ctaSubtitle: 'Sin registro necesario. En menos de 60 segundos.',
      ctaBtn: 'Abrir Calculadora de Alquiler',
    },
    privacy: {
      metaTitle: 'Política de Privacidad — RentDivider',
      metaDesc: 'Política de Privacidad de RentDivider. Información transparente sobre procesamiento local, analítica, cookies y publicidad.',
      breadcrumb: 'Política de Privacidad',
      h1: 'Política de Privacidad',
      subtitle: 'Última actualización: 20 de julio de 2026. Declaraciones claras y transparentes sobre el tratamiento de datos y privacidad.',
      s1Title: '1. Sin Cuenta ni Registro Obligatorio',
      s1Body: 'En RentDivider (rentdivider.com) priorizamos la privacidad del usuario. No necesitas registrar una cuenta, iniciar sesión ni proporcionar datos de identidad personal (como nombre completo, correo o teléfono) para acceder o usar nuestra calculadora de alquiler.',
      s2Title: '2. Almacenamiento Local y Codificación en el Hash de la URL',
      s2P1: 'Todos los cálculos — incluidos importes de alquiler, superficie de habitaciones, ventajas seleccionadas y gastos de servicios — se procesan íntegramente en tu navegador mediante JavaScript del lado del cliente.',
      s2P2: 'Cuando utilizas la función de enlace compartible, el estado de tus datos se codifica estrictamente en el fragmento hash de la URL (por ejemplo, https://rentdivider.com/#calc=...). Dado que los fragmentos hash permanecen en el navegador y nunca se envían en las cabeceras al servidor, tus datos personalizados no se almacenan en ningún servidor web remoto.',
      s3Title: '3. Recopilación Voluntaria de Datos Personales',
      s3Body: 'No recopilamos datos personales más allá de lo que escribas voluntariamente en la calculadora (como nombres de pila o etiquetas de habitación) con fines de visualización. Estos datos permanecen en tu dispositivo o en el enlace compartido generado.',
      s4Title: '4. Google Analytics y Seguimiento Web',
      s4Body: 'Podemos utilizar Google Analytics para recopilar estadísticas agregadas y anónimas de rendimiento del sitio web (como tipo de navegador, categoría de dispositivo, páginas vistas y país). Google Analytics utiliza cookies para recopilar información estándar de registro de internet con el fin de mejorar la experiencia de usuario y no se utiliza para identificar visitantes individuales.',
      s5Title: '5. Google AdSense y Cookies de Terceros',
      s5P1: 'RentDivider puede mostrar anuncios de terceros en el futuro mediante Google AdSense o redes publicitarias similares para cubrir los costes de alojamiento y desarrollo.',
      s5P2: 'Proveedores externos, incluido Google, pueden usar cookies para mostrar anuncios basados en visitas previas del usuario a RentDivider u otros sitios web. El uso de cookies publicitarias por parte de Google permite mostrar anuncios personalizados basados en tu visita a nuestro sitio o a otros sitios en internet.',
      s5OptOutBefore: 'Los usuarios pueden inhabilitar la publicidad personalizada visitando ',
      s5OptOutGoogle: 'Configuración de Anuncios de Google',
      s5OptOutOr: ' o ',
      s5OptOutAbout: 'aboutads.info',
      s6Title: '6. Contacto',
      s6BeforeLink: 'Si tienes preguntas sobre esta Política de Privacidad, visita nuestra ',
      s6LinkText: 'Página de Contacto',
      s6AfterLink: ' o envía un correo a mobashirali0316@gmail.com.',
    },
    terms: {
      metaTitle: 'Términos de Servicio — RentDivider',
      metaDesc: 'Términos de Servicio de RentDivider. Exenciones de responsabilidad, limitaciones y pautas de uso de nuestra calculadora gratuita.',
      breadcrumb: 'Términos de Servicio',
      h1: 'Términos de Servicio',
      subtitle: 'Última actualización: 20 de julio de 2026. Condiciones que rigen el uso de RentDivider.',
      s1Title: '1. Solo con Fines Informativos y de Estimación',
      s1Body: 'RentDivider se ofrece estrictamente "tal cual" con fines generales de información y estimación. Los cálculos, fórmulas, proporciones y resúmenes generados por la calculadora sirven como herramienta informal de presupuesto para compañeros de piso.',
      s2Title: '2. No Constituye Asesoramiento Financiero ni Legal',
      s2Body: 'RentDivider no presta asesoramiento financiero, inmobiliario, contable ni legal. El uso de esta herramienta no establece relación profesional alguna. Los resultados generados no constituyen un contrato de arrendamiento legalmente vinculante entre compañeros o propietarios.',
      s3Title: '3. Responsabilidad del Usuario para Verificar Cálculos',
      s3Body: 'Los usuarios son los únicos responsables de verificar de forma independiente todas las cifras matemáticas, medidas de habitaciones, puntuaciones de ventajas y reparto de servicios antes de firmar contratos de alquiler o transferir dinero.',
      s4Title: '4. Sin Garantía de Exactitud',
      s4Body: 'Aunque buscamos la máxima precisión matemática, RentDivider no ofrece garantías, expresas ni implícitas, sobre la exactitud, integridad, fiabilidad o idoneidad de los cálculos para un contrato de alquiler o vivienda concretos.',
      s5Title: '5. Limitación de Responsabilidad',
      s5Body: 'En la máxima medida permitida por la ley aplicable, RentDivider, sus creadores, operadores y afiliados no serán responsables de ningún daño directo, indirecto, incidental o consecuente, ni de disputas entre compañeros o pérdidas financieras derivadas del uso o imposibilidad de uso de esta calculadora.',
      s6Title: '6. Preguntas y Contacto',
      s6BeforeLink: 'Para cualquier consulta sobre estos términos, contáctanos a través de nuestra ',
      s6LinkText: 'Página de Contacto',
      s6AfterLink: ' o escribe a mobashirali0316@gmail.com.',
    },
    err404: {
      metaTitle: '404: Página No Encontrada — RentDivider',
      metaDesc: 'La página que buscas no existe en RentDivider. Vuelve a nuestra calculadora gratuita de alquiler.',
      badge: 'Error 404',
      h1: 'Página No Encontrada',
      body: 'Lo sentimos, la ruta URL que intentas visitar no existe o ha sido movida.',
      ctaHome: '← Ir a la Calculadora',
      ctaFaq: 'Guía de Equidad y FAQ',
    },
    err500: {
      metaTitle: '500: Error del Servidor — RentDivider',
      metaDesc: 'Ocurrió un error inesperado en RentDivider. Vuelve a nuestra calculadora gratuita de alquiler.',
      badge: 'Error 500',
      h1: 'Algo Salió Mal',
      body: 'Ocurrió un error inesperado al procesar esta página. Intenta recargar o vuelve a la calculadora.',
      ctaHome: '← Volver a la Calculadora',
      ctaContact: 'Reportar Error a Soporte',
    },
  },

  fr: {
    homeLabel: 'Accueil',
    about: {
      metaTitle: 'À propos — Calculateur RentDivider',
      metaDesc: 'Découvrez RentDivider. Notre mission : rendre la répartition du loyer en colocation juste, transparente et sans conflit, sans inscription.',
      breadcrumb: 'À propos',
      h1: 'À propos de RentDivider',
      subtitle: 'Conçu pour rendre le partage du loyer entre colocataires juste, transparent et sans conflit.',
      s1Title: 'Qu’est-ce que RentDivider ?',
      s1P1: 'RentDivider est un calculateur en ligne gratuit de répartition de loyer conçu pour les colocataires, locataires et couples partageant un appartement ou une maison.',
      s1P2: 'Notre outil calcule automatiquement des parts équitables à l’aide de formules mathématiques basées sur la surface des chambres, les salles de bain privées, les dressings, les balcons, les places de parking et les charges partagées.',
      s2Title: 'Pourquoi RentDivider Existe : Le Partage Égal Est Souvent Injuste',
      s2Intro: 'En emménageant ensemble, beaucoup de colocataires divisent simplement le loyer total par le nombre d’occupants. Bien que simple en apparence, cette approche est souvent injuste :',
      s2Bullets: [
        { label: 'Tailles de Chambres Inégales', text: 'Un colocataire occupe une grande suite de 250 pieds² tandis qu’un autre dispose d’une petite chambre de 110 pieds².' },
        { label: 'Équipements Exclusifs', text: 'Les suites principales disposent souvent d’une salle de bain privée, d’un dressing ou d’un balcon inaccessible aux autres.' },
        { label: 'Écarts de Stationnement', text: 'Payer le même loyer lorsqu’un seul colocataire bénéficie d’un garage couvert crée des tensions.' },
      ],
      s2Outro: 'RentDivider résout ce problème en établissant une base mathématique neutre qui intègre la surface et les avantages privés afin que chacun paie pour la valeur réelle reçue.',
      s3Title: '100% Gratuit et Sans Inscription',
      s3Body: 'RentDivider est entièrement gratuit. Aucun compte, mot de passe ou e-mail n’est requis pour utiliser le calculateur. Les calculs sont effectués en direct dans votre navigateur et partageables en un clic.',
      s4Title: 'Des Questions ou Suggestions ?',
      s4BeforeLink: 'Nous améliorons continuellement nos algorithmes. Visitez notre ',
      s4LinkText: 'Page de Contact',
      s4AfterLink: ' pour nous envoyer vos suggestions ou questions.',
    },
    contact: {
      metaTitle: 'Contact — Support & Retours | RentDivider',
      metaDesc: 'Contactez RentDivider. Envoyez vos commentaires, demandes de fonctionnalités ou questions sur notre calculateur de loyer gratuit.',
      breadcrumb: 'Contact',
      h1: 'Support & Commentaires',
      subtitle: 'Une question, un retour ou une idée d’amélioration pour RentDivider ? Envoyez-nous un message ci-dessous.',
      directContact: 'Contact Direct',
      emailSupport: 'Support E-mail',
      website: 'Site Web',
      responseTime: 'Délai de Réponse',
      responseTimeText: 'Nous répondons généralement sous 24 heures.',
      quickHelp: 'Liens d’Aide Rapide',
      linkFaq: 'Questions Fréquentes',
      linkAbout: 'À propos de notre formule de calcul',
      linkPrivacy: 'Lire notre Politique de Confidentialité',
      sendMessageTitle: 'Envoyez-nous un Message',
      successTitle: 'Message Envoyé avec Succès !',
      successBody: 'Merci d’avoir contacté RentDivider. Nous avons bien reçu votre message et vous répondrons rapidement.',
      nameLabel: 'Votre Nom *',
      namePlaceholder: 'Camille Martin',
      emailLabel: 'Votre E-mail *',
      emailPlaceholder: 'camille@exemple.fr',
      subjectLabel: 'Objet',
      subjects: [
        { value: 'General Feedback', label: 'Retour Général' },
        { value: 'Feature Request', label: 'Demande de Fonctionnalité' },
        { value: 'Report an Issue', label: 'Signaler un Problème' },
        { value: 'Calculation Question', label: 'Question sur le Calcul' },
      ],
      messageLabel: 'Message *',
      messagePlaceholder: 'Expliquez-nous comment nous pouvons vous aider...',
      submitBtn: 'Envoyer le Message',
      sendingBtn: 'Envoi en cours...',
      errName: 'Veuillez saisir votre nom.',
      errEmail: 'Veuillez saisir une adresse e-mail valide.',
      errMsg: 'Veuillez saisir votre message.',
      errFail: 'Échec de l’envoi. Réessayez ou écrivez directement à mobashirali0316@gmail.com.',
      errNetwork: 'Erreur réseau. Vérifiez votre connexion ou écrivez à mobashirali0316@gmail.com.',
    },
    faqPage: {
      metaTitle: 'Guide Mathématique & FAQ — RentDivider',
      metaDesc: 'Guide complet pour calculer un loyer équitable en colocation : surface des chambres, équipements privés et partage des charges.',
      breadcrumbCalc: 'Calculateur',
      breadcrumbFaq: 'Guide d’Équité & FAQ',
      badge: 'Guide Complet',
      h1: 'La Science du Partage Équitable du Loyer',
      subtitle: 'Pourquoi un partage égal crée des conflits, comment fonctionne la pondération mathématique et comment établir un accord transparent.',
      s1Title: 'Le Mythe du Partage Égal',
      s1P1: 'En emménageant en colocation, beaucoup divisent simplement le loyer total par le nombre de chambres. Bien que simple, cette méthode génère presque toujours des ressentiments.',
      s1P2: 'Les chambres sont rarement identiques. Un colocataire peut profiter d’une grande suite avec salle de bain privée, dressing et balcon, tandis qu’un autre occupe une petite chambre avec salle de bain partagée. Un loyer égal fait subventionner les avantages du premier par le second.',
      s2Title: 'Comment Fonctionne la Pondération Multifactorielle',
      s2Intro: 'RentDivider utilise un algorithme pondéré qui évalue séparément l’espace et les équipements :',
      s2Bullets: [
        { label: 'Surface (Superficie)', text: 'Évalue la surface de chaque chambre par rapport à la moyenne du logement.' },
        { label: 'Accès Salle de Bain Privée', text: 'Distingue salle de bain privative attenante, salle de bain privée séparée et salle de bain partagée.' },
        { label: 'Rangements & Dressing', text: 'Prend en compte les dressings par rapport aux placards standards ou réduits.' },
        { label: 'Parking & Balcon', text: 'Intègre les places de garage dédiées ou l’accès exclusif à un balcon.' },
      ],
      s3Title: 'Gérer les Charges vs. Loyer de Base',
      s3Body: 'Une erreur fréquente consiste à mélanger les charges variables (électricité, eau, internet, gaz) dans le calcul des équipements de chambre. Les charges correspondent à une consommation partagée à diviser équitablement, tandis que le loyer de base reflète la valeur de chaque chambre.',
      ctaTitle: 'Prêt à calculer votre répartition équitable ?',
      ctaSubtitle: 'Aucune inscription requise. Moins de 60 secondes.',
      ctaBtn: 'Ouvrir le Calculateur de Loyer',
    },
    privacy: {
      metaTitle: 'Politique de Confidentialité — RentDivider',
      metaDesc: 'Politique de Confidentialité de RentDivider. Informations sur le traitement local sans inscription, Google Analytics, cookies et publicité.',
      breadcrumb: 'Confidentialité',
      h1: 'Politique de Confidentialité',
      subtitle: 'Dernière mise à jour : 20 juillet 2026. Informations claires et transparentes sur la gestion des données et la confidentialité.',
      s1Title: '1. Aucun Compte ni Inscription Requis',
      s1Body: 'Chez RentDivider (rentdivider.com), nous donnons la priorité à la vie privée. Vous n’avez pas besoin de créer de compte, de vous connecter ni de fournir d’informations d’identité personnelle (nom complet, e-mail ou téléphone) pour accéder à notre calculateur de loyer.',
      s2Title: '2. Stockage Local et Encodage par Hash d’URL',
      s2P1: 'Tous les calculs — montants de loyer, surfaces des chambres, équipements et charges — sont traités intégralement dans votre navigateur via JavaScript côté client.',
      s2P2: 'Lorsque vous utilisez le lien de partage, vos données sont encodées uniquement dans le fragment hash de l’URL (ex. : https://rentdivider.com/#calc=...). Comme les fragments hash restent dans le navigateur et ne sont jamais transmis dans les requêtes serveur, vos données ne sont pas stockées sur un serveur distant.',
      s3Title: '3. Collecte Volontaire de Données Personnelles',
      s3Body: 'Nous ne collectons aucune donnée personnelle au-delà de ce que vous saisissez volontairement dans le calculateur (comme les prénoms ou noms de chambre) pour l’affichage. Ces données restent sur votre appareil ou dans votre lien partagé.',
      s4Title: '4. Google Analytics et Suivi Web',
      s4Body: 'Nous pouvons utiliser Google Analytics pour recueillir des statistiques agrégées et anonymes de performance du site (type de navigateur, catégorie d’appareil, pages vues et pays). Google Analytics utilise des cookies pour collecter des journaux standards afin d’améliorer l’expérience utilisateur et n’identifie pas les visiteurs individuels.',
      s5Title: '5. Google AdSense et Cookies Tiers',
      s5P1: 'RentDivider peut afficher à l’avenir des publicités tierces via Google AdSense ou des régies similaires pour financer l’hébergement et le développement.',
      s5P2: 'Des fournisseurs tiers, dont Google, peuvent utiliser des cookies pour diffuser des annonces basées sur vos visites précédentes sur RentDivider ou d’autres sites web. L’utilisation de cookies publicitaires par Google permet de diffuser des annonces personnalisées selon votre navigation.',
      s5OptOutBefore: 'Vous pouvez désactiver la publicité personnalisée en visitant ',
      s5OptOutGoogle: 'Paramètres des annonces Google',
      s5OptOutOr: ' ou ',
      s5OptOutAbout: 'aboutads.info',
      s6Title: '6. Nous Contacter',
      s6BeforeLink: 'Pour toute question concernant cette Politique de Confidentialité, consultez notre ',
      s6LinkText: 'Page de Contact',
      s6AfterLink: ' ou écrivez à mobashirali0316@gmail.com.',
    },
    terms: {
      metaTitle: 'Conditions d’Utilisation — RentDivider',
      metaDesc: 'Conditions d’Utilisation de RentDivider. Avertissements, limitations de responsabilité et règles d’utilisation du calculateur gratuit.',
      breadcrumb: 'Conditions d’Utilisation',
      h1: 'Conditions d’Utilisation',
      subtitle: 'Dernière mise à jour : 20 juillet 2026. Conditions régissant l’utilisation de RentDivider.',
      s1Title: '1. À Titre Informatif et Estimatif Uniquement',
      s1Body: 'RentDivider est fourni strictement « tel quel » à des fins générales d’information et d’estimation. Les calculs, formules, ratios et récapitulatifs générés constituent un outil budgétaire informel pour les colocataires.',
      s2Title: '2. Aucun Conseil Financier ou Juridique',
      s2Body: 'RentDivider ne fournit aucun conseil financier, immobilier, comptable ou juridique. L’utilisation de cet outil ne crée aucune relation professionnelle. Les résultats générés ne constituent pas un contrat de bail juridiquement contraignant.',
      s3Title: '3. Responsabilité de Vérification par l’Utilisateur',
      s3Body: 'Les utilisateurs sont seuls responsables de vérifier de manière indépendante tous les montants, mesures de chambres, scores d’équipements et répartitions de charges avant de signer un bail ou de transférer des fonds.',
      s4Title: '4. Absence de Garantie d’Exactitude',
      s4Body: 'Bien que nous visions une précision mathématique maximale, RentDivider n’accorde aucune garantie, expresse ou implicite, quant à l’exactitude, l’exhaustivité, la fiabilité ou l’adéquation des calculs à un bail ou logement spécifique.',
      s5Title: '5. Limitation de Responsabilité',
      s5Body: 'Dans toute la mesure permise par la loi applicable, RentDivider, ses créateurs, exploitants et affiliés ne sauraient être tenus responsables des dommages directs, indirects, accessoires ou consécutifs, ni des litiges entre colocataires résultant de l’utilisation de ce calculateur.',
      s6Title: '6. Questions & Contact',
      s6BeforeLink: 'Pour toute question relative à ces conditions, contactez-nous via notre ',
      s6LinkText: 'Page de Contact',
      s6AfterLink: ' ou par e-mail à mobashirali0316@gmail.com.',
    },
    err404: {
      metaTitle: '404 : Page Introuvable — RentDivider',
      metaDesc: 'La page recherchée n’existe pas sur RentDivider. Retournez à notre calculateur de loyer gratuit.',
      badge: 'Erreur 404',
      h1: 'Page Introuvable',
      body: 'Désolé, l’URL demandée n’existe pas ou a été déplacée.',
      ctaHome: '← Aller au Calculateur',
      ctaFaq: 'Guide d’Équité & FAQ',
    },
    err500: {
      metaTitle: '500 : Erreur Serveur — RentDivider',
      metaDesc: 'Une erreur inattendue est survenue sur RentDivider. Retournez à notre calculateur de loyer gratuit.',
      badge: 'Erreur 500',
      h1: 'Une Erreur Est Survenue',
      body: 'Une erreur inattendue s’est produite lors du traitement de cette page. Veuillez actualiser ou revenir au calculateur.',
      ctaHome: '← Retour au Calculateur',
      ctaContact: 'Signaler l’erreur au Support',
    },
  },

  de: {
    homeLabel: 'Startseite',
    about: {
      metaTitle: 'Über uns — RentDivider Mietrechner',
      metaDesc: 'Erfahre mehr über RentDivider. Unsere Mission: Faire, transparente und streitfreie Mietaufteilung für WGs ohne Registrierung.',
      breadcrumb: 'Über uns',
      h1: 'Über RentDivider',
      subtitle: 'Entwickelt für eine faire, transparente und streitfreie Mietaufteilung in WGs.',
      s1Title: 'Was ist RentDivider?',
      s1P1: 'RentDivider ist ein kostenloser Online-Mietrechner für Mitbewohner, WGs und Paare, die sich eine Mietwohnung oder ein Haus teilen.',
      s1P2: 'Unser Tool berechnet faire Mietanteile automatisch anhand mathematischer Formeln für Zimmergröße, eigenes Bad, begehbaren Kleiderschrank, Balkon, Garagenstellplatz und gemeinsame Nebenkosten.',
      s2Title: 'Warum RentDivider Existiert: Gleiche Aufteilung Ist Oft Unfair',
      s2Intro: 'Beim Zusammenziehen teilen viele WGs die Gesamtmiete einfach durch die Anzahl der Bewohner. Das klingt einfach, ist in der Praxis aber oft unfair:',
      s2Bullets: [
        { label: 'Unterschiedliche Zimmergrößen', text: 'Ein Mitbewohner bekommt ein 250 sq. ft. großes Hauptzimmer, ein anderer nur ein 110 sq. ft. kleines Zimmer.' },
        { label: 'Exklusive Ausstattung', text: 'Größere Zimmer bieten oft ein eigenes Bad, einen begehbaren Schrank oder einen direkten Balkonzugang.' },
        { label: 'Parkplatz-Unterschiede', text: 'Gleiche Miete zu zahlen, wenn nur eine Person einen Garagenstellplatz nutzt, führt schnell zu Unmut.' },
      ],
      s2Outro: 'RentDivider schafft eine neutrale mathematische Grundlage, die Zimmergrößen und Extras einbezieht, damit jeder genau für den Nutzen zahlt, den er erhält.',
      s3Title: '100% Kostenlos & Ohne Anmeldung',
      s3Body: 'RentDivider ist völlig kostenlos. Für die Nutzung sind weder Konto noch Passwort oder E-Mail-Adresse nötig. Alle Berechnungen laufen direkt im Browser und lassen sich mit einem Klick teilen.',
      s4Title: 'Fragen oder Feedback?',
      s4BeforeLink: 'Wir verbessern unsere Berechnungen laufend. Besuche unsere ',
      s4LinkText: 'Kontaktseite',
      s4AfterLink: ', um uns Vorschläge oder Fragen zu senden.',
    },
    contact: {
      metaTitle: 'Kontakt — Support & Feedback | RentDivider',
      metaDesc: 'Kontaktiere RentDivider. Sende Feedback, Funktionswünsche oder Fragen zu unserem kostenlosen Mietrechner.',
      breadcrumb: 'Kontakt',
      h1: 'Support & Feedback',
      subtitle: 'Hast du Fragen, Feedback oder Funktionswünsche für RentDivider? Sende uns unten eine Nachricht.',
      directContact: 'Direkter Kontakt',
      emailSupport: 'E-Mail-Support',
      website: 'Webseite',
      responseTime: 'Antwortzeit',
      responseTimeText: 'Wir antworten in der Regel innerhalb von 24 Stunden.',
      quickHelp: 'Schnelle Hilfelinks',
      linkFaq: 'Häufig Gestellte Fragen',
      linkAbout: 'Über unsere Berechnungsformel',
      linkPrivacy: 'Datenschutzerklärung lesen',
      sendMessageTitle: 'Nachricht Senden',
      successTitle: 'Nachricht Erfolgreich Gesendet!',
      successBody: 'Vielen Dank für deine Nachricht an RentDivider. Wir haben deine Anfrage erhalten und melden uns in Kürze.',
      nameLabel: 'Dein Name *',
      namePlaceholder: 'Max Mustermann',
      emailLabel: 'Deine E-Mail *',
      emailPlaceholder: 'max@beispiel.de',
      subjectLabel: 'Betreff',
      subjects: [
        { value: 'General Feedback', label: 'Allgemeines Feedback' },
        { value: 'Feature Request', label: 'Funktionswunsch' },
        { value: 'Report an Issue', label: 'Problem melden' },
        { value: 'Calculation Question', label: 'Frage zur Berechnung' },
      ],
      messageLabel: 'Nachricht *',
      messagePlaceholder: 'Wie können wir dir helfen?',
      submitBtn: 'Nachricht Senden',
      sendingBtn: 'Wird gesendet...',
      errName: 'Bitte gib deinen Namen ein.',
      errEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      errMsg: 'Bitte gib eine Nachricht ein.',
      errFail: 'Senden fehlgeschlagen. Bitte versuche es erneut oder schreibe direkt an mobashirali0316@gmail.com.',
      errNetwork: 'Netzwerkfehler. Prüfe deine Verbindung oder schreibe an mobashirali0316@gmail.com.',
    },
    faqPage: {
      metaTitle: 'Mietberechnungs-Guide & FAQ — RentDivider',
      metaDesc: 'Ausführlicher Leitfaden für faire Mietaufteilung in WGs: Zimmergröße, Ausstattungspunkte und Nebenkosten.',
      breadcrumbCalc: 'Rechner',
      breadcrumbFaq: 'Fairness-Guide & FAQ',
      badge: 'Vollständiger Leitfaden',
      h1: 'Die Mathematik Fairer WG-Mietaufteilung',
      subtitle: 'Warum eine pauschale Teilung zu Konflikten führt, wie gewichtete Faktoren funktionieren und wie ihr eine transparente Einigung erzielt.',
      s1Title: 'Der Mythos der Gleichen Aufteilung',
      s1P1: 'Beim Einzug in eine WG teilen viele die Gesamtmiete einfach durch die Anzahl der Zimmer. Das ist simpel, führt aber fast immer zu verstecktem Unmut.',
      s1P2: 'Selten sind alle Zimmer gleichwertig. Ein Bewohner hat ein großes Zimmer mit eigenem Bad und Balkon, während ein anderer ein kleines Zimmer mit Gemeinschaftsbad nutzt. Bei gleicher Miete subventioniert das kleinere Zimmer den Komfort des größeren.',
      s2Title: 'So Funktioniert die Multi-Faktor-Gewichtung',
      s2Intro: 'RentDivider bewertet Wohnfläche und private Extras getrennt:',
      s2Bullets: [
        { label: 'Zimmerfläche', text: 'Bewertet die Quadratfuß-/Quadratmeterfläche jedes Zimmers im Verhältnis zum Durchschnitt.' },
        { label: 'Eigenes Bad', text: 'Unterscheidet zwischen eigenem Bad und Gemeinschaftsbad.' },
        { label: 'Stauraum & Schrank', text: 'Berücksichtigt begehbare Kleiderschränke gegenüber normalem Stauraum.' },
        { label: 'Parkplatz & Balkon', text: 'Bezieht Garagenstellplätze und privaten Balkonzugang ein.' },
      ],
      s3Title: 'Nebenkosten vs. Kaltmiete',
      s3Body: 'Ein häufiger Fehler ist es, variable Nebenkosten (Strom, Wasser, Internet, Gas) mit Zimmer-Extras zu vermischen. Nebenkosten werden gemeinsam verbraucht und sollten gleichmäßig aufgeteilt werden, während die Kaltmiete den Zimmerwert abbildet.',
      ctaTitle: 'Bereit für eure faire Mietaufteilung?',
      ctaSubtitle: 'Keine Anmeldung nötig. Dauert unter 60 Sekunden.',
      ctaBtn: 'Mietrechner Öffnen',
    },
    privacy: {
      metaTitle: 'Datenschutzerklärung — RentDivider',
      metaDesc: 'Datenschutzerklärung von RentDivider. Transparente Informationen zu lokaler Verarbeitung ohne Anmeldung, Analytics, Cookies und Werbung.',
      breadcrumb: 'Datenschutz',
      h1: 'Datenschutzerklärung',
      subtitle: 'Stand: 20. Juli 2026. Klare, transparente Hinweise zur Datenverarbeitung und zum Datenschutz.',
      s1Title: '1. Kein Konto und Keine Registrierung Erforderlich',
      s1Body: 'Bei RentDivider (rentdivider.com) steht der Datenschutz an erster Stelle. Für die Nutzung unseres Mietrechners musst du weder ein Konto anlegen noch dich anmelden oder persönliche Identitätsdaten (wie vollständigen Namen, E-Mail oder Telefonnummer) angeben.',
      s2Title: '2. Clientseitige Speicherung & URL-Hash-Kodierung',
      s2P1: 'Alle Berechnungen — einschließlich Mietbeträgen, Zimmergrößen, Ausstattungsmerkmalen und Nebenkosten — werden vollständig in deinem Browser mittels clientseitigem JavaScript verarbeitet.',
      s2P2: 'Wenn du die Teilen-Funktion nutzt, wird dein Eingabezustand ausschließlich im URL-Hash-Fragment kodiert (z. B. https://rentdivider.com/#calc=...). Da URL-Hash-Fragmente im Browser verbleiben und nicht an Server-Header übertragen werden, werden deine Eingaben nicht auf einem externen Server gespeichert.',
      s3Title: '3. Freiwillige Angabe Persönlicher Daten',
      s3Body: 'Wir erheben keine personenbezogenen Daten über das hinaus, was du freiwillig zur Anzeige in den Rechner eingibst (z. B. Vornamen oder Zimmerbezeichnungen). Diese Daten verbleiben auf deinem Gerät oder in deinem generierten Link.',
      s4Title: '4. Google Analytics & Web-Tracking',
      s4Body: 'Wir können Google Analytics einsetzen, um aggregierte, anonyme Nutzungsstatistiken (wie Browsertyp, Gerätekategorie, Seitenaufrufe und Land) zu erfassen. Google Analytics verwendet Cookies zur Erhebung allgemeiner Zugriffsdaten, um die Nutzererfahrung zu verbessern, und dient nicht der Identifizierung einzelner Besucher.',
      s5Title: '5. Google AdSense & Cookies von Drittanbietern',
      s5P1: 'RentDivider kann künftig Werbung über Google AdSense oder ähnliche Netzwerke anzeigen, um Hosting- und Entwicklungskosten zu decken.',
      s5P2: 'Drittanbieter, einschließlich Google, können Cookies verwenden, um Anzeigen basierend auf früheren Besuchen auf RentDivider oder anderen Websites auszuspielen. Durch den Einsatz von Werbe-Cookies können Google und seine Partner personalisierte Anzeigen schalten.',
      s5OptOutBefore: 'Nutzer können personalisierte Werbung deaktivieren unter ',
      s5OptOutGoogle: 'Google-Anzeigeneinstellungen',
      s5OptOutOr: ' oder ',
      s5OptOutAbout: 'aboutads.info',
      s6Title: '6. Kontakt',
      s6BeforeLink: 'Bei Fragen zu dieser Datenschutzerklärung besuche unsere ',
      s6LinkText: 'Kontaktseite',
      s6AfterLink: ' oder sende eine E-Mail an mobashirali0316@gmail.com.',
    },
    terms: {
      metaTitle: 'Nutzungsbedingungen — RentDivider',
      metaDesc: 'Nutzungsbedingungen von RentDivider. Haftungsausschlüsse, Haftungsbeschränkungen und Hinweise zur Nutzung unseres kostenlosen Mietrechners.',
      breadcrumb: 'Nutzungsbedingungen',
      h1: 'Nutzungsbedingungen',
      subtitle: 'Stand: 20. Juli 2026. Bedingungen für die Nutzung von RentDivider.',
      s1Title: '1. Nur zu Informations- und Schätzungszwecken',
      s1Body: 'RentDivider wird streng „wie besehen“ zu allgemeinen Informations- und Schätzungszwecken bereitgestellt. Die vom Rechner erzeugten Ergebnisse, Formeln, Verhältnisse und Übersichten dienen ausschließlich als unverbindliches Planungstool für Mitbewohner.',
      s2Title: '2. Keine Finanz- oder Rechtsberatung',
      s2Body: 'RentDivider bietet keine Finanz-, Immobilien-, Steuer- oder Rechtsberatung. Durch die Nutzung entsteht kein Beratungsverhältnis. Die Ergebnisse stellen keinen rechtlich verbindlichen Mietvertrag dar.',
      s3Title: '3. Eigenverantwortliche Prüfung durch Nutzer',
      s3Body: 'Nutzer sind allein dafür verantwortlich, alle mathematischen Werte, Raummaße, Ausstattungspunkte und Nebenkostenaufteilungen eigenständig zu prüfen, bevor sie Mietverträge abschließen oder Zahlungen leisten.',
      s4Title: '4. Keine Gewähr für Richtigkeit',
      s4Body: 'Obwohl wir höchste mathematische Präzision anstreben, übernimmt RentDivider keine ausdrückliche oder stillschweigende Gewähr für die Richtigkeit, Vollständigkeit, Zuverlässigkeit oder Eignung der Berechnungen für ein konkretes Mietverhältnis.',
      s5Title: '5. Haftungsbeschränkung',
      s5Body: 'Soweit gesetzlich zulässig, haften RentDivider, seine Ersteller, Betreiber und Partner nicht für direkte, indirekte, zufällige oder Folgeschäden sowie Streitigkeiten oder finanzielle Verluste, die aus der Nutzung oder Nichtverfügbarkeit dieses Rechners entstehen.',
      s6Title: '6. Fragen & Kontakt',
      s6BeforeLink: 'Bei Fragen zu diesen Bedingungen kontaktiere uns über unsere ',
      s6LinkText: 'Kontaktseite',
      s6AfterLink: ' oder per E-Mail an mobashirali0316@gmail.com.',
    },
    err404: {
      metaTitle: '404: Seite Nicht Gefunden — RentDivider',
      metaDesc: 'Die gesuchte Seite existiert auf RentDivider nicht. Kehre zum kostenlosen Mietrechner zurück.',
      badge: '404 Fehler',
      h1: 'Seite Nicht Gefunden',
      body: 'Entschuldigung, die aufgerufene URL existiert nicht oder wurde verschoben.',
      ctaHome: '← Zum Mietrechner',
      ctaFaq: 'Fairness-Guide & FAQ',
    },
    err500: {
      metaTitle: '500: Serverfehler — RentDivider',
      metaDesc: 'Auf RentDivider ist ein unerwarteter Fehler aufgetreten. Kehre zum kostenlosen Mietrechner zurück.',
      badge: '500 Serverfehler',
      h1: 'Etwas Ist Schiefgelaufen',
      body: 'Bei der Verarbeitung dieser Seite ist ein unerwarteter Fehler aufgetreten. Bitte lade neu oder kehre zum Rechner zurück.',
      ctaHome: '← Zurück zum Rechner',
      ctaContact: 'Fehler dem Support melden',
    },
  },

  hi: {
    homeLabel: 'होम',
    about: {
      metaTitle: 'हमारे बारे में — RentDivider किराया कैलकुलेटर',
      metaDesc: 'RentDivider के बारे में जानें। हमारा उद्देश्य बिना किसी साइन-अप के रूममेट्स के बीच किराया बांटना निष्पक्ष, पारदर्शी और आसान बनाना है।',
      breadcrumb: 'हमारे बारे में',
      h1: 'RentDivider के बारे में',
      subtitle: 'रूममेट्स के बीच किराया विभाजन को निष्पक्ष, पारदर्शी और विवाद-मुक्त बनाने के लिए तैयार।',
      s1Title: 'RentDivider क्या है?',
      s1P1: 'RentDivider एक मुफ्त वेब-आधारित रूममेट किराया विभाजन कैलकुलेटर है, जिसे किराए के फ्लैट या घर साझा करने वाले रूममेट्स और कपल्स के लिए बनाया गया है।',
      s1P2: 'यह टूल कमरे के आकार (वर्ग फीट), निजी बाथरूम, बड़ी अलमारी, बाल्कनी, पार्किंग और साझा बिजली-पानी के खर्चों के आधार पर गणितीय रूप से सही हिस्सा निकालता है।',
      s2Title: 'RentDivider क्यों ज़रूरी है: बराबर बांटना अक्सर अनुचित होता है',
      s2Intro: 'साथ रहने पर कई रूममेट्स कुल किराए को सीधे लोगों की संख्या से भाग दे देते हैं। यह आसान तो लगता है, लेकिन वास्तविक घरों में अक्सर अनुचित होता है:',
      s2Bullets: [
        { label: 'कमरों के आकार में अंतर', text: 'एक रूममेट को 250 वर्ग फीट का बड़ा मास्टर बेडरूम मिलता है जबकि दूसरे को 110 वर्ग फीट का छोटा कमरा।' },
        { label: 'निजी सुविधाएं', text: 'मास्टर बेडरूम में अक्सर निजी बाथरूम, बड़ी अलमारी या बाल्कनी होती है जिसका उपयोग अन्य रूममेट नहीं कर सकते।' },
        { label: 'पार्किंग का अंतर', text: 'जब केवल एक रूममेट को ढकी हुई गैराज पार्किंग मिले तो बराबर किराया देना विवाद पैदा कर सकता है।' },
      ],
      s2Outro: 'RentDivider कमरों के आकार और सुविधाओं को ध्यान में रखकर एक निष्पक्ष गणितीय आधार तय करता है ताकि हर कोई उसी के अनुसार भुगतान करे जो उसे मिलता है।',
      s3Title: '100% मुफ्त और बिना साइन-अप',
      s3Body: 'RentDivider का उपयोग पूरी तरह मुफ्त है। कैलकुलेटर चलाने के लिए किसी अकाउंट, पासवर्ड या ईमेल की आवश्यकता नहीं है। आपकी गणना सीधे आपके ब्राउज़र में होती है और आप एक क्लिक में लिंक शेयर कर सकते हैं।',
      s4Title: 'सवाल या सुझाव हैं?',
      s4BeforeLink: 'हम अपने एल्गोरिदम को लगातार बेहतर बना रहे हैं। सुझाव या सवाल भेजने के लिए हमारे ',
      s4LinkText: 'संपर्क पृष्ठ',
      s4AfterLink: ' पर जाएं।',
    },
    contact: {
      metaTitle: 'संपर्क करें — RentDivider सहायता और प्रतिक्रिया',
      metaDesc: 'RentDivider से संपर्क करें। हमारे मुफ्त रूममेट किराया कैलकुलेटर के बारे में सुझाव, प्रतिक्रिया या सवाल भेजें।',
      breadcrumb: 'संपर्क करें',
      h1: 'सहायता और प्रतिक्रिया',
      subtitle: 'RentDivider के लिए कोई सवाल, सुझाव या प्रतिक्रिया है? नीचे हमें संदेश भेजें।',
      directContact: 'सीधा संपर्क',
      emailSupport: 'ईमेल सहायता',
      website: 'वेबसाइट',
      responseTime: 'प्रतिक्रिया समय',
      responseTimeText: 'हम आमतौर पर 24 घंटे के भीतर जवाब देते हैं।',
      quickHelp: 'त्वरित सहायता लिंक',
      linkFaq: 'अक्सर पूछे जाने वाले सवाल',
      linkAbout: 'हमारे किराया गणना फॉर्मूले के बारे में',
      linkPrivacy: 'गोपनीयता नीति पढ़ें',
      sendMessageTitle: 'हमें संदेश भेजें',
      successTitle: 'संदेश सफलतापूर्वक भेजा गया!',
      successBody: 'RentDivider से संपर्क करने के लिए धन्यवाद। हमें आपका संदेश मिल गया है और हम जल्द ही जवाब देंगे।',
      nameLabel: 'आपका नाम *',
      namePlaceholder: 'रोहित शर्मा',
      emailLabel: 'आपका ईमेल *',
      emailPlaceholder: 'rohit@example.com',
      subjectLabel: 'विषय',
      subjects: [
        { value: 'General Feedback', label: 'सामान्य प्रतिक्रिया' },
        { value: 'Feature Request', label: 'नई सुविधा का अनुरोध' },
        { value: 'Report an Issue', label: 'समस्या की रिपोर्ट करें' },
        { value: 'Calculation Question', label: 'गणना से जुड़ा सवाल' },
      ],
      messageLabel: 'संदेश *',
      messagePlaceholder: 'बताएं कि हम आपकी कैसे मदद कर सकते हैं...',
      submitBtn: 'संदेश भेजें',
      sendingBtn: 'भेजा जा रहा है...',
      errName: 'कृपया अपना नाम दर्ज करें।',
      errEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      errMsg: 'कृपया अपना संदेश दर्ज करें।',
      errFail: 'संदेश भेजने में विफल। कृपया पुनः प्रयास करें या सीधे mobashirali0316@gmail.com पर ईमेल करें।',
      errNetwork: 'नेटवर्क त्रुटि। कृपया अपना इंटरनेट जांचें या mobashirali0316@gmail.com पर ईमेल करें।',
    },
    faqPage: {
      metaTitle: 'किराया गणित गाइड और सवाल-जवाब — RentDivider',
      metaDesc: 'रूममेट्स के बीच सही किराया बांटने की पूरी गाइड: कमरों के आकार का गणित, मास्टर बेडरूम वेटेज और साझा बिल।',
      breadcrumbCalc: 'कैलकुलेटर',
      breadcrumbFaq: 'निष्पक्षता गाइड और FAQ',
      badge: 'पूरी गाइड',
      h1: 'निष्पक्ष रूममेट किराया विभाजन का विज्ञान',
      subtitle: 'बराबर किराया बांटने से विवाद क्यों होता है, मल्टी-फैक्टर वेटिंग कैसे काम करती है और सभी की सहमति से पारदर्शी समझौता कैसे बनाएं।',
      s1Title: 'बराबर विभाजन का मिथक',
      s1P1: 'जब रूममेट्स एक साथ फ्लैट में जाते हैं, तो अक्सर कुल किराए को कमरों की संख्या से भाग दे देते हैं। यह आसान है, लेकिन इससे मनमुटाव पैदा होता है।',
      s1P2: 'सभी कमरे एक जैसे नहीं होते। किसी को निजी बाथरूम, बड़ी अलमारी और बाल्कनी वाला 250 वर्ग फीट का कमरा मिलता है, तो किसी को साझा बाथरूम वाला 120 वर्ग फीट का कमरा। बराबर किराया छोटे कमरे वाले से बड़े कमरे की सुविधाओं की भरपाई कराता है।',
      s2Title: 'मल्टी-फैक्टर वेटिंग कैसे काम करती है',
      s2Intro: 'RentDivider जगह और सुविधाओं का अलग-अलग मूल्यांकन करने के लिए वेटेड एल्गोरिदम का उपयोग करता है:',
      s2Bullets: [
        { label: 'क्षेत्रफल (वर्ग फीट)', text: 'औसत की तुलना में हर कमरे के आकार का मूल्यांकन करता है।' },
        { label: 'निजी बाथरूम', text: 'अटैच्ड निजी बाथरूम और साझा बाथरूम के बीच अंतर करता है।' },
        { label: 'अलमारी और स्टोरेज', text: 'सामान्य अलमारी की तुलना में बड़ी वॉक-इन क्लोसेट को महत्व देता है।' },
        { label: 'पार्किंग और बाल्कनी', text: 'निजी गैराज पार्किंग और निजी बाल्कनी के मूल्य को जोड़ता है।' },
      ],
      s3Title: 'साझा बिल बनाम मूल किराया',
      s3Body: 'बिजली, पानी, इंटरनेट और गैस जैसे साझा खर्चों को कमरे की सुविधाओं के साथ मिलाना एक आम गलती है। साझा उपयोगिता बिल सभी में बराबर बंटने चाहिए, जबकि मूल किराया कमरे के भौतिक मूल्य पर आधारित होना चाहिए।',
      ctaTitle: 'सही किराया विभाजन निकालने के लिए तैयार हैं?',
      ctaSubtitle: 'साइन-अप की ज़रूरत नहीं। 60 सेकंड से भी कम समय में।',
      ctaBtn: 'किराया कैलकुलेटर खोलें',
    },
    privacy: {
      metaTitle: 'गोपनीयता नीति — RentDivider',
      metaDesc: 'RentDivider गोपनीयता नीति। बिना साइन-अप, क्लाइंट-साइड डेटा प्रोसेसिंग, Google Analytics, कुकीज़ और विज्ञापन के बारे में जानकारी।',
      breadcrumb: 'गोपनीयता नीति',
      h1: 'गोपनीयता नीति',
      subtitle: 'अंतिम अपडेट: 20 जुलाई 2026। डेटा प्रबंधन और गोपनीयता के संबंध में स्पष्ट और पारदर्शी जानकारी।',
      s1Title: '1. किसी अकाउंट या साइन-अप की आवश्यकता नहीं',
      s1Body: 'RentDivider (rentdivider.com) में हम उपयोगकर्ता की गोपनीयता को प्राथमिकता देते हैं। हमारे किराया कैलकुलेटर का उपयोग करने के लिए आपको अकाउंट बनाने, लॉगिन करने या व्यक्तिगत पहचान जानकारी (जैसे पूरा नाम, ईमेल या फोन नंबर) देने की आवश्यकता नहीं है।',
      s2Title: '2. क्लाइंट-साइड डेटा स्टोरेज और URL हैश एन्कोडिंग',
      s2P1: 'सभी गणनाएं — जिनमें किराया राशि, कमरे का क्षेत्रफल, सुविधाएं और उपयोगिता बिल शामिल हैं — पूरी तरह से आपके वेब ब्राउज़र में क्लाइंट-साइड JavaScript के माध्यम से संसाधित होती हैं।',
      s2P2: 'जब आप शेयर लिंक सुविधा का उपयोग करते हैं, तो आपका इनपुट डेटा केवल URL फ़्रैगमेंट हैश (जैसे https://rentdivider.com/#calc=...) में एन्कोड होता है। चूंकि URL हैश फ़्रैगमेंट ब्राउज़र में ही रहते हैं और सर्वर अनुरोध हेडर में नहीं भेजे जाते, इसलिए आपका कस्टम डेटा किसी रिमोट वेब सर्वर पर संग्रहीत नहीं होता।',
      s3Title: '3. स्वैच्छिक व्यक्तिगत डेटा संग्रह',
      s3Body: 'प्रदर्शन के लिए आप कैलकुलेटर में जो नाम या कमरे के लेबल स्वयं दर्ज करते हैं, उसके अलावा हम कोई व्यक्तिगत डेटा एकत्र नहीं करते। यह डेटा आपके डिवाइस या आपके बनाए गए शेयर लिंक में ही रहता है।',
      s4Title: '4. Google Analytics और वेब ट्रैकिंग',
      s4Body: 'हम वेबसाइट के समग्र और गुमनाम प्रदर्शन आंकड़े (जैसे ब्राउज़र प्रकार, डिवाइस श्रेणी, पेज व्यू और देश) एकत्र करने के लिए Google Analytics का उपयोग कर सकते हैं। Google Analytics मानक इंटरनेट लॉग जानकारी एकत्र करने के लिए कुकीज़ का उपयोग करता है ताकि उपयोगकर्ता अनुभव बेहतर हो सके और इसका उपयोग किसी व्यक्ति की पहचान करने के लिए नहीं किया जाता।',
      s5Title: '5. Google AdSense और तृतीय-पक्ष कुकीज़ प्रकटीकरण',
      s5P1: 'RentDivider होस्टिंग और विकास लागतों को पूरा करने के लिए भविष्य में Google AdSense या इसी तरह के विज्ञापन नेटवर्क के माध्यम से तृतीय-पक्ष विज्ञापन दिखा सकता है।',
      s5P2: 'Google सहित तृतीय-पक्ष विक्रेता RentDivider या अन्य वेबसाइटों पर उपयोगकर्ता की पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं। Google द्वारा विज्ञापन कुकीज़ के उपयोग से वह और उसके साझेदार आपकी विज़िट के आधार पर व्यक्तिगत विज्ञापन दिखा सकते हैं।',
      s5OptOutBefore: 'उपयोगकर्ता व्यक्तिगत विज्ञापनों से ऑप्ट-आउट करने के लिए ',
      s5OptOutGoogle: 'Google विज्ञापन सेटिंग्स',
      s5OptOutOr: ' या ',
      s5OptOutAbout: 'aboutads.info',
      s6Title: '6. संपर्क करें',
      s6BeforeLink: 'यदि इस गोपनीयता नीति के संबंध में आपके कोई प्रश्न हैं, तो कृपया हमारे ',
      s6LinkText: 'संपर्क पृष्ठ',
      s6AfterLink: ' पर जाएं या mobashirali0316@gmail.com पर ईमेल करें।',
    },
    terms: {
      metaTitle: 'सेवा की शर्तें — RentDivider',
      metaDesc: 'RentDivider सेवा की शर्तें। हमारे मुफ्त रूममेट किराया कैलकुलेटर के उपयोग के लिए अस्वीकरण, दायित्व सीमाएं और दिशानिर्देश।',
      breadcrumb: 'सेवा की शर्तें',
      h1: 'सेवा की शर्तें',
      subtitle: 'अंतिम अपडेट: 20 जुलाई 2026। RentDivider के उपयोग को नियंत्रित करने वाली शर्तें।',
      s1Title: '1. केवल शैक्षिक और अनुमान के उद्देश्य से',
      s1Body: 'RentDivider सामान्य जानकारी और अनुमान के उद्देश्य से पूरी तरह "जैसा है" (as is) आधार पर प्रदान किया जाता है। हमारे कैलकुलेटर द्वारा उत्पन्न गणनाएं, फॉर्मूले, अनुपात और सारांश रूममेट्स के लिए एक अनौपचारिक बजट टूल के रूप में हैं।',
      s2Title: '2. वित्तीय या कानूनी सलाह नहीं',
      s2Body: 'RentDivider कोई वित्तीय, रियल एस्टेट, लेखांकन या कानूनी सलाह प्रदान नहीं करता है। इस टूल के उपयोग से कोई पेशेवर संबंध स्थापित नहीं होता। प्राप्त परिणाम रूममेट्स या मकान मालिकों के बीच कानूनी रूप से बाध्यकारी किराया समझौता नहीं हैं।',
      s3Title: '3. गणना सत्यापित करने की उपयोगकर्ता की जिम्मेदारी',
      s3Body: 'किसी भी किराया समझौते में प्रवेश करने, पैसे ट्रांसफर करने या कानूनी अनुबंध पर हस्ताक्षर करने से पहले सभी गणितीय आंकड़ों, कमरों की माप, सुविधा स्कोर और बिल विभाजन को स्वतंत्र रूप से सत्यापित करने की जिम्मेदारी पूरी तरह उपयोगकर्ता की है।',
      s4Title: '4. सटीकता की कोई वारंटी नहीं',
      s4Body: 'यद्यपि हम अधिकतम गणितीय सटीकता का प्रयास करते हैं, RentDivider किसी विशिष्ट किराया समझौते या घर के लेआउट के लिए गणनाओं की सटीकता, पूर्णता, विश्वसनीयता या उपयुक्तता की कोई स्पष्ट या निहित वारंटी नहीं देता।',
      s5Title: '5. दायित्व की सीमा',
      s5Body: 'लागू कानून द्वारा अनुमत अधिकतम सीमा तक, RentDivider, इसके निर्माता, संचालक और सहयोगी इस कैलकुलेटर के उपयोग या उपयोग न कर पाने से होने वाले किसी भी प्रत्यक्ष, अप्रत्यक्ष, आकस्मिक, परिणामी नुकसान, रूममेट विवाद या वित्तीय क्षति के लिए उत्तरदायी नहीं होंगे।',
      s6Title: '6. सवाल और संपर्क',
      s6BeforeLink: 'इन शर्तों से जुड़े किसी भी प्रश्न के लिए कृपया हमारे ',
      s6LinkText: 'संपर्क पृष्ठ',
      s6AfterLink: ' के माध्यम से संपर्क करें या mobashirali0316@gmail.com पर ईमेल करें।',
    },
    err404: {
      metaTitle: '404: पृष्ठ नहीं मिला — RentDivider',
      metaDesc: 'आप जिस पृष्ठ को खोज रहे हैं वह RentDivider पर मौजूद नहीं है। हमारे मुफ्त किराया कैलकुलेटर पर वापस जाएं।',
      badge: '404 त्रुटि',
      h1: 'पृष्ठ नहीं मिला',
      body: 'क्षमा करें, आप जिस URL पथ पर जाना चाहते हैं वह मौजूद नहीं है या हटाया जा चुका है।',
      ctaHome: '← किराया कैलकुलेटर पर जाएं',
      ctaFaq: 'निष्पक्षता गाइड और FAQ',
    },
    err500: {
      metaTitle: '500: सर्वर त्रुटि — RentDivider',
      metaDesc: 'RentDivider पर एक अप्रत्याशित त्रुटि हुई। हमारे मुफ्त किराया कैलकुलेटर पर वापस जाएं।',
      badge: '500 सर्वर त्रुटि',
      h1: 'कुछ गलत हो गया',
      body: 'इस पृष्ठ को प्रोसेस करते समय एक अप्रत्याशित त्रुटि हुई। कृपया रिफ्रेश करें या कैलकुलेटर पर लौटें।',
      ctaHome: '← कैलकुलेटर पर लौटें',
      ctaContact: 'सहायता को त्रुटि रिपोर्ट करें',
    },
  },
};

export function getPagesI18n(lang: string = 'en'): PagesI18n {
  return PAGES_I18N[(lang as Language)] || PAGES_I18N.en;
}

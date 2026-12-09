import type {LangCode} from '../types';

export interface LegalNavLabels {
  backToSimulator: string;
  about: string;
  legal: string;
  privacy: string;
  cookies: string;
  contact: string;
  cookieSettings: string;
}

export interface ConsentCopy {
  title: string;
  summary: string;
  acceptAll: string;
  rejectNonEssential: string;
  configure: string;
  savePreferences: string;
  necessaryTitle: string;
  necessaryDesc: string;
  adsTitle: string;
  adsDesc: string;
  alwaysActive: string;
  tcfNote: string;
}

export interface LegalPagesCopy {
  nav: LegalNavLabels;
  consent: ConsentCopy;
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    editorialCriteriaTitle: string;
    editorialCriteria: string[];
  };
  legal: {
    title: string;
    subtitle: string;
    identityRows: {label: string; value: string}[];
    sections: {heading: string; body: string}[];
  };
  privacy: {
    title: string;
    subtitle: string;
    lastUpdated: string;
    sections: {heading: string; body: string}[];
    adsenseTitle: string;
    adsenseBody: string;
    adsenseLinks: {label: string; url: string}[];
  };
  cookies: {
    title: string;
    subtitle: string;
    intro: string;
    tableHeaders: [string, string, string, string];
    rows: [string, string, string, string][];
    manageBtn: string;
    browserNote: string;
  };
  contact: {
    title: string;
    subtitle: string;
    reasonsTitle: string;
    reasons: string[];
    directEmailLabel: string;
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    submitBtn: string;
    copyBtn: string;
    copiedMsg: string;
    sentHint: string;
    validationError: string;
  };
  expandedEditorial: {
    stepGuideTitle: string;
    stepGuideIntro: string;
    examplesTitle: string;
    examples: {title: string; scenario: string; takeaway: string}[];
  };
}

const ES_LEGAL: LegalPagesCopy = {
  nav: {
    backToSimulator: 'Volver al simulador IRPF',
    about: 'Sobre nosotros',
    legal: 'Aviso legal',
    privacy: 'Política de privacidad',
    cookies: 'Política de cookies',
    contact: 'Contacto',
    cookieSettings: 'Configurar cookies',
  },
  consent: {
    title: 'Privacidad y gestión de cookies (RGPD / IAB TCF v2.2)',
    summary:
      'Usamos almacenamiento local técnico (localStorage) para guardar tu simulación en tu navegador y cookies publicitarias de Google AdSense (sujetas a tu consentimiento) para financiar la herramienta gratuita.',
    acceptAll: 'Aceptar todas',
    rejectNonEssential: 'Rechazar no esenciales',
    configure: 'Configurar',
    savePreferences: 'Guardar preferencias',
    necessaryTitle: 'Almacenamiento técnico necesario (localStorage)',
    necessaryDesc:
      'Conserva idioma, inmuebles, checklist y parámetros de simulación exclusivamente en tu dispositivo.',
    adsTitle: 'Publicidad y medición (Google AdSense / IAB TCF v2.2)',
    adsDesc:
      'Permite a Google y socios mostrar anuncios personalizados o limitados según tu elección.',
    alwaysActive: 'Siempre activo',
    tcfNote:
      'Compatible con el marco RGPD europeo (UE/España) y la gestión de consentimiento de Google AdSense.',
  },
  about: {
    title: 'Sobre nosotros — Bastelar Digital y RentaClara',
    subtitle:
      'Proyecto editorial y de herramientas prácticas orientativas para entender y preparar trámites fiscales en España sin exponer datos sensibles.',
    paragraphs: [
      'Bastelar Digital (bastelar.com) es una iniciativa independiente radicada en Madrid (España) especializada en calculadoras educativas, simuladores orientativos y guías prácticas en varios idiomas pensadas para resolver dudas cotidianas de residentes, trabajadores por cuenta ajena, autónomos y pequeños propietarios.',
      'RentaClara (rentaclara.bastelar.com) nace con un objetivo concreto: ofrecer un entorno claro y sin fricciones donde cualquier contribuyente pueda simular de manera orientativa su declaración de la Renta (IRPF), ordenar sus gastos deducibles de alquiler o actividad económica, revisar un checklist documental completo y generar un resumen limpio en PDF antes de acudir al borrador oficial de la Agencia Tributaria o a su asesor fiscal.',
      'Toda la herramienta está diseñada bajo principios de privacidad por defecto: funciona 100 % en el navegador del usuario, no solicita DNI/NIF, IBAN ni claves de acceso, y traduce su interfaz a siete idiomas habituales en España (español, inglés, árabe, darija marroquí, rumano, chino y francés) para facilitar la comprensión de conceptos fiscales complejos.',
    ],
    editorialCriteriaTitle: 'Cómo elaboramos y verificamos los contenidos',
    editorialCriteria: [
      'Contraste periódico con la normativa pública vigente de la Ley del IRPF (LIRPF) y manuales prácticos publicados por la Agencia Tributaria (AEAT).',
      'Separación estricta entre Base General y Base del Ahorro, reducciones habituales de vivienda habitual, límites orientativos de planes de pensiones y mínimos personales y familiares.',
      'Revisión editorial continua para evitar lenguaje ambiguo, explicando en cada bloque que se trata de una estimación orientativa y educativa que no sustituye la liquidación oficial en Renta WEB.',
    ],
  },
  legal: {
    title: 'Aviso Legal e Identidad del Responsable',
    subtitle:
      'Información general conforme a la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE).',
    identityRows: [
      {label: 'Titular / Proyecto', value: 'Bastelar Digital (proyecto editorial independiente bastelar.com)'},
      {label: 'Ubicación / Domicilio', value: 'Madrid, España (Unión Europea)'},
      {label: 'Dominio del servicio', value: 'https://rentaclara.bastelar.com'},
      {label: 'Correo electrónico de contacto', value: 'contacto@bastelar.com'},
      {label: 'Finalidad del sitio', value: 'Simulador orientativo educativo, checklist documental y guía informativa sobre IRPF'},
    ],
    sections: [
      {
        heading: '1. Objeto y alcance informativo',
        body: 'El acceso y uso de rentaclara.bastelar.com es gratuito y tiene fines exclusivamente informativos y educativos. RentaClara no tiene vinculación con la Agencia Estatal de Administración Tributaria (AEAT), no presenta declaraciones oficiales y no presta asesoramiento fiscal, contable o jurídico personalizado.',
      },
      {
        heading: '2. Responsabilidad sobre los cálculos',
        body: 'Las escalas aplicadas combinan la tarifa estatal y una referencia autonómica media de carácter orientativo. Las deducciones específicas de cada comunidad autónoma, situaciones patrimoniales complejas o cambios normativos posteriores pueden modificar el resultado real en el borrador oficial Renta WEB.',
      },
      {
        heading: '3. Propiedad intelectual y enlaces externos',
        body: 'El diseño, código fuente de interfaz, textos editoriales y esquema gráfico RentaClaraSvg pertenecen a Bastelar Digital. Los enlaces informativos o de afiliación debidamente identificados (Amazon tag=bastelar-21) conducen a sitios de terceros con sus propias condiciones legales.',
      },
    ],
  },
  privacy: {
    title: 'Política de Privacidad',
    subtitle:
      'Tratamiento de datos, funcionamiento local en el navegador y cláusula específica sobre publicidad de Google AdSense.',
    lastUpdated: 'Última actualización: diciembre de 2026',
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        body: 'El responsable editorial de rentaclara.bastelar.com es Bastelar Digital (Madrid, España), con correo de contacto contacto@bastelar.com.',
      },
      {
        heading: '2. Simulación 100 % local y ausencia de datos sensibles',
        body: 'RentaClara no dispone de base de datos propia en servidor para los cálculos fiscales. No solicitamos ni almacenamos DNI, NIE/NIF, IBAN bancario, contraseñas ni certificados digitales. Los importes orientativos, inmuebles (propertyList), checklist y notas se almacenan únicamente en el almacenamiento local (localStorage) de tu navegador o en el fragmento #r= de la URL cuando decides compartir una simulación.',
      },
      {
        heading: '3. Comunicaciones por correo electrónico',
        body: 'Si nos escribes voluntariamente a contacto@bastelar.com mediante la página de contacto, trataremos tu dirección y mensaje exclusivamente para responder a tu consulta, sugerencia o solicitud de derechos de privacidad, sin cederlos a terceros ni usarlos para envíos comerciales.',
      },
      {
        heading: '4. Derechos RGPD del usuario',
        body: 'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a contacto@bastelar.com, así como presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es) y revocar tu consentimiento de cookies desde el enlace del pie de página.',
      },
    ],
    adsenseTitle: '5. Publicidad de terceros y Google AdSense (cookie de DoubleClick)',
    adsenseBody:
      'Este sitio utiliza Google AdSense para financiar su mantenimiento gratuito. Proveedores terceros, incluido Google, utilizan cookies (como la cookie de DoubleClick / cookies publicitarias de Google) para mostrar anuncios basados en las visitas anteriores del usuario a este sitio web o a otros sitios web de Internet. El uso de cookies de publicidad permite a Google y a sus socios mostrar anuncios basados en las visitas realizadas por los usuarios a nuestros sitios o a otros sitios en Internet. Los usuarios pueden inhabilitar la publicidad personalizada en la configuración de anuncios de Google o gestionar las cookies de proveedores terceros participantes a través de aboutads.info.',
    adsenseLinks: [
      {label: 'Configuración de anuncios de Google (adssettings.google.com)', url: 'https://adssettings.google.com'},
      {label: 'Inhabilitar cookies de terceros (aboutads.info)', url: 'https://www.aboutads.info/choices/'},
      {label: 'Cómo utiliza Google la información de sitios asociados', url: 'https://policies.google.com/technologies/ads'},
    ],
  },
  cookies: {
    title: 'Política de Cookies y Almacenamiento Local',
    subtitle:
      'Detalle de almacenamiento técnico en navegador y cookies publicitarias compatibles con el RGPD y el marco TCF v2.2 de IAB.',
    intro:
      'Una cookie o clave de almacenamiento local es un pequeño archivo o registro que el navegador guarda para recordar preferencias o permitir servicios de medición y publicidad. En RentaClara distinguimos estrictamente entre almacenamiento técnico local y cookies de publicidad sujetas a consentimiento previo en el Espacio Económico Europeo.',
    tableHeaders: ['Nombre / Proveedor', 'Finalidad', 'Tipo', 'Duración / Control'],
    rows: [
      [
        'rentaclara_state_v1 / propertyList',
        'Guardar en tu dispositivo la simulación, inmuebles, checklist y notas.',
        'Técnica (localStorage)',
        'Persistente local (borrable desde el navegador)',
      ],
      [
        'rentaclara_lang_v1 / rentaclara_consent_v1',
        'Recordar el idioma elegido y tu preferencia de consentimiento RGPD.',
        'Técnica (localStorage)',
        'Persistente local',
      ],
      [
        'Google AdSense / DoubleClick (IDE, DSID, __gads)',
        'Mostrar anuncios automáticos, limitar frecuencia y, si lo aceptas, personalizar publicidad.',
        'Publicitaria (terceros)',
        'Según elección CMP / TCF v2.2 (adssettings.google.com)',
      ],
    ],
    manageBtn: 'Abrir configuración de cookies ahora',
    browserNote:
      'Además del panel de consentimiento de este sitio, puedes bloquear o eliminar cookies en cualquier momento desde la configuración de privacidad de Chrome, Firefox, Safari o Edge.',
  },
  contact: {
    title: 'Contacto y Soporte — Bastelar Digital',
    subtitle:
      'Escríbenos si detectas algún error de cálculo, quieres proponer mejoras o ejercer derechos sobre tus datos.',
    reasonsTitle: '¿Para qué puedes contactarnos?',
    reasons: [
      'Soporte técnico sobre la simulación, impresión PDF o exportación JSON/CSV.',
      'Sugerencias de nuevas deducciones orientativas, ejemplos o mejoras en los 7 idiomas.',
      'Comunicación de posibles erratas en textos, enlaces o cálculos orientativos.',
      'Consultas de privacidad, retirada de consentimiento o derechos RGPD.',
    ],
    directEmailLabel: 'Correo electrónico directo del proyecto:',
    formTitle: 'Formulario de contacto rápido',
    nameLabel: 'Tu nombre o alias',
    emailLabel: 'Tu correo de respuesta',
    topicLabel: 'Motivo de la consulta',
    topics: [
      'Soporte técnico / uso de RentaClara',
      'Sugerencia o mejora editorial',
      'Aviso de error en cálculo o traducción',
      'Privacidad, cookies y derechos RGPD',
    ],
    messageLabel: 'Mensaje (no incluyas DNI, IBAN ni datos fiscales personales)',
    submitBtn: 'Preparar envío a contacto@bastelar.com',
    copyBtn: 'Copiar mensaje y correo',
    copiedMsg: 'Texto copiado junto con contacto@bastelar.com.',
    sentHint:
      'Se ha abierto tu cliente de correo con el borrador dirigido a contacto@bastelar.com. Si no se abrió automáticamente, copia el mensaje con el botón de al lado.',
    validationError: 'Completa tu nombre, un correo válido y el mensaje antes de enviar.',
  },
  expandedEditorial: {
    stepGuideTitle: 'Cómo utilizar el simulador de la Renta paso a paso',
    stepGuideIntro:
      'RentaClara estructura la preparación de tu declaración de la Renta (IRPF) en seis bloques consecutivos para que no olvides ningún rendimiento ni deducción antes de abrir Renta WEB. Puedes empezar cargando uno de los escenarios rápidos superiores o introducir tus propios importes orientativos en euros.',
    examplesTitle: 'Ejemplos prácticos habituales en España',
    examples: [
      {
        title: 'Ejemplo 1: Asalariado con un pagador y donativo',
        scenario: 'Salario bruto anual de 32.000 €, cotizaciones de Seguridad Social de 1.980 €, retenciones en nómina de 4.950 € y un donativo de 150 € a una ONG acogida.',
        takeaway: 'El simulador aplica el gasto general de 2.000 €, calcula la cuota progresiva tras el mínimo personal de 5.550 € y aplica el 80 % de deducción sobre los primeros 250 € donados, mostrando al instante la diferencia orientativa a devolver o a pagar.',
      },
      {
        title: 'Ejemplo 2: Propietario con alquiler residencial e inversiones',
        scenario: 'Nómina de 28.000 €, piso alquilado todo el año como vivienda habitual por 10.800 € con IBI, comunidad, seguro, reparaciones, intereses hipotecarios y 1.800 € de amortización, más 1.800 € de ganancia en fondos indexados.',
        takeaway: 'Separa la Base General (donde el rendimiento neto positivo del alquiler recibe su reducción del 50 % o 60 %) de la Base del Ahorro (dividendos, intereses y plusvalía de fondos), compensando automáticamente los gastos dentro de los límites orientativos.',
      },
      {
        title: 'Ejemplo 3: Trabajador autónomo con Modelo 130',
        scenario: 'Ingresos de actividad económica de 42.000 €, gastos deducibles de 8.400 €, cuota RETA de 4.100 €, 4.500 € retenidos en facturas y 2.100 € ingresados mediante cuatro Modelos 130 trimestrales.',
        takeaway: 'Aplica el 5 % de gastos de difícil justificación (hasta 2.000 €) sobre el rendimiento neto previo y suma tanto las retenciones en factura como los pagos fraccionados del Modelo 130 para estimar la liquidación anual real.',
      },
    ],
  },
};

const EN_LEGAL: LegalPagesCopy = {
  nav: {
    backToSimulator: 'Back to IRPF simulator',
    about: 'About us',
    legal: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookies policy',
    contact: 'Contact',
    cookieSettings: 'Cookie settings',
  },
  consent: {
    title: 'Privacy & Cookie Preferences (GDPR / IAB TCF v2.2)',
    summary:
      'We use essential local browser storage (localStorage) to keep your simulation on your device, and Google AdSense advertising cookies (subject to your consent) to keep this tool free.',
    acceptAll: 'Accept all',
    rejectNonEssential: 'Reject non-essential',
    configure: 'Configure',
    savePreferences: 'Save preferences',
    necessaryTitle: 'Essential technical storage (localStorage)',
    necessaryDesc: 'Stores selected language, properties, checklist, and simulation inputs locally only.',
    adsTitle: 'Advertising & measurement (Google AdSense / IAB TCF v2.2)',
    adsDesc: 'Allows Google and partners to display personalized or non-personalized ads per your choice.',
    alwaysActive: 'Always active',
    tcfNote: 'Aligned with EU/Spanish GDPR and Google AdSense consent management.',
  },
  about: {
    title: 'About Us — Bastelar Digital & RentaClara',
    subtitle:
      'Independent educational web tools built to help residents and taxpayers in Spain understand and prepare IRPF tax paperwork safely.',
    paragraphs: [
      'Bastelar Digital (bastelar.com) is an independent software and editorial initiative based in Madrid, Spain, creating multilingual educational calculators, orientative simulators, and practical guides for employees, freelancers (autónomos), and landlords.',
      'RentaClara (rentaclara.bastelar.com) was designed with one clear goal: helping taxpayers estimate their annual Spanish Renta (IRPF) return, organize deductible rental and business expenses, check off supporting documents, and export a clean printable PDF summary before reviewing their official draft in Renta WEB.',
      'Built on privacy-by-design principles, RentaClara runs 100% client-side in your browser, never asks for DNI/NIE/NIF, IBAN, or AEAT credentials, and supports seven common languages across Spain (Spanish, English, Arabic, Moroccan Darija, Romanian, Chinese, and French).',
    ],
    editorialCriteriaTitle: 'How we select and verify content',
    editorialCriteria: [
      'Regular cross-checks against Spanish LIRPF tax rules and official Agencia Tributaria (AEAT) public guides.',
      'Clear separation between General Base and Savings Base, residential rental reductions, pension caps, and family allowances.',
      'Transparent labeling reminding users that results are orientative and educational rather than official tax advice.',
    ],
  },
  legal: {
    title: 'Legal Notice & Publisher Identity',
    subtitle: 'Publisher details and terms of informational use under Spanish Law 34/2002 (LSSI-CE).',
    identityRows: [
      {label: 'Publisher / Project', value: 'Bastelar Digital (independent editorial project bastelar.com)'},
      {label: 'Location', value: 'Madrid, Spain (European Union)'},
      {label: 'Domain', value: 'https://rentaclara.bastelar.com'},
      {label: 'Contact email', value: 'contacto@bastelar.com'},
      {label: 'Purpose', value: 'Educational orientative IRPF simulator, document checklist, and guide'},
    ],
    sections: [
      {
        heading: '1. Informational Scope',
        body: 'RentaClara is free and strictly informational/educational. It is not affiliated with the Spanish Tax Agency (AEAT), does not file official tax returns, and does not provide personalized tax or legal advice.',
      },
      {
        heading: '2. Orientative Estimates',
        body: 'Calculations use combined state and average regional tax brackets. Regional deductions, complex capital situations, or statutory updates may change the final figures in official Renta WEB.',
      },
      {
        heading: '3. Intellectual Property & External Links',
        body: 'All original UI code, editorial prose, and RentaClaraSvg graphics belong to Bastelar Digital. Disclosed affiliate links (Amazon tag=bastelar-21) lead to external sites governed by their own terms.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Browser-local processing, zero sensitive data collection, and Google AdSense disclosure.',
    lastUpdated: 'Last updated: December 2026',
    sections: [
      {
        heading: '1. Data Controller',
        body: 'The publisher responsible for rentaclara.bastelar.com is Bastelar Digital (Madrid, Spain), reachable at contacto@bastelar.com.',
      },
      {
        heading: '2. 100% Client-Side Processing',
        body: 'RentaClara stores no tax inputs on any backend server. We never request DNI/NIE/NIF, IBAN, or passwords. Your simulation, propertyList, checklist, and notes stay solely in your browser localStorage or inside #r= URL hashes you choose to share.',
      },
      {
        heading: '3. Email Inquiries',
        body: 'If you write to contacto@bastelar.com, your email and message are used solely to reply to your support, feedback, or GDPR request.',
      },
      {
        heading: '4. GDPR Rights',
        body: 'You may exercise access, erasure, rectification, objection, portability, and restriction rights by emailing contacto@bastelar.com, or lodge a complaint with the Spanish Data Protection Agency (aepd.es).',
      },
    ],
    adsenseTitle: '5. Third-Party Advertising & Google AdSense (DoubleClick Cookie)',
    adsenseBody:
      'Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet. Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings or opt out of a third-party vendor’s use of cookies for personalized advertising by visiting aboutads.info.',
    adsenseLinks: [
      {label: 'Google Ads Settings (adssettings.google.com)', url: 'https://adssettings.google.com'},
      {label: 'Third-party ad opt-out (aboutads.info)', url: 'https://www.aboutads.info/choices/'},
      {label: 'How Google uses data on partner sites', url: 'https://policies.google.com/technologies/ads'},
    ],
  },
  cookies: {
    title: 'Cookies & Local Storage Policy',
    subtitle: 'Breakdown of technical browser storage and GDPR/TCF v2.2 advertising cookies.',
    intro:
      'RentaClara separates strictly necessary local storage (used to persist your simulation and language offline in your browser) from optional Google AdSense advertising cookies managed via GDPR consent.',
    tableHeaders: ['Name / Vendor', 'Purpose', 'Type', 'Duration / Control'],
    rows: [
      ['rentaclara_state_v1 / propertyList', 'Saves simulation figures, properties, checklist, and notes locally.', 'Technical (localStorage)', 'Persistent locally'],
      ['rentaclara_lang_v1 / rentaclara_consent_v1', 'Stores selected language and GDPR consent preferences.', 'Technical (localStorage)', 'Persistent locally'],
      ['Google AdSense / DoubleClick (IDE, DSID, __gads)', 'Delivers Auto Ads, frequency capping, and consented personalization.', 'Advertising (3rd party)', 'Controlled via CMP / adssettings.google.com'],
    ],
    manageBtn: 'Update cookie preferences now',
    browserNote: 'You can also clear or block cookies anytime in Chrome, Firefox, Safari, or Edge settings.',
  },
  contact: {
    title: 'Contact & Support — Bastelar Digital',
    subtitle: 'Reach out for technical support, translation or calculation feedback, or GDPR privacy requests.',
    reasonsTitle: 'How can we help?',
    reasons: [
      'Technical support with the IRPF simulator, PDF printing, or JSON/CSV export.',
      'Suggestions for new orientative scenarios, regional notes, or multilingual wording.',
      'Reporting calculation bugs, typos, or broken links.',
      'GDPR privacy inquiries and consent revocation.',
    ],
    directEmailLabel: 'Official domain contact email:',
    formTitle: 'Quick contact form',
    nameLabel: 'Your name or alias',
    emailLabel: 'Your reply email',
    topicLabel: 'Topic',
    topics: [
      'Technical support / using RentaClara',
      'Editorial suggestion or improvement',
      'Report calculation or translation issue',
      'Privacy, cookies & GDPR rights',
    ],
    messageLabel: 'Message (never include DNI/NIE, IBAN, or personal tax IDs)',
    submitBtn: 'Open email to contacto@bastelar.com',
    copyBtn: 'Copy message & email',
    copiedMsg: 'Message and contacto@bastelar.com copied.',
    sentHint: 'Your email client was triggered for contacto@bastelar.com. If it did not open, use the copy button.',
    validationError: 'Please enter your name, a valid email, and a message.',
  },
  expandedEditorial: {
    stepGuideTitle: 'How to use the Renta IRPF simulator step by step',
    stepGuideIntro:
      'RentaClara splits Spanish IRPF preparation into six focused stages so you can check every income stream and deduction before opening official Renta WEB. Load a quick preset or enter your own orientative amounts in euros.',
    examplesTitle: 'Practical Spanish IRPF scenarios',
    examples: [
      {
        title: 'Example 1: Salaried employee with charity donation',
        scenario: '€32,000 gross salary, €1,980 Social Security, €4,950 payroll withholdings, and €150 NGO donation.',
        takeaway: 'Applies the €2,000 standard deduction, computes progressive tax above the €5,550 personal allowance, and grants an 80% credit on the first €250 donated.',
      },
      {
        title: 'Example 2: Landlord with residential lease & index funds',
        scenario: '€28,000 salary, €10,800 residential rental with IBI, HOA, insurance, repairs, mortgage interest, and €1,800 depreciation plus €1,800 fund gains.',
        takeaway: 'Separates General Base (applying the 50% or 60% residential rental reduction) from Savings Base (dividends, interest, and fund capital gains).',
      },
      {
        title: 'Example 3: Freelancer (Autónomo) with Modelo 130',
        scenario: '€42,000 gross revenue, €8,400 deductible costs, €4,100 RETA fees, €4,500 invoice withholdings, and €2,100 Modelo 130 prepayments.',
        takeaway: 'Applies the 5% simplified allowance (capped at €2,000) and credits both invoice withholdings and all four quarterly Modelo 130 payments.',
      },
    ],
  },
};

export function getLegalCopy(lang: LangCode): LegalPagesCopy {
  if (lang === 'es') return ES_LEGAL;
  if (lang === 'en') return EN_LEGAL;

  const localizedNav: Record<Exclude<LangCode, 'es' | 'en'>, LegalNavLabels> = {
    fr: {
      backToSimulator: 'Retour au simulateur IRPF',
      about: 'À propos',
      legal: 'Mentions légales',
      privacy: 'Confidentialité',
      cookies: 'Cookies',
      contact: 'Contact',
      cookieSettings: 'Gérer les cookies',
    },
    ro: {
      backToSimulator: 'Înapoi la simulatorul IRPF',
      about: 'Despre noi',
      legal: 'Mențiuni legale',
      privacy: 'Confidențialitate',
      cookies: 'Politica cookies',
      contact: 'Contact',
      cookieSettings: 'Setări cookies',
    },
    ar: {
      backToSimulator: 'العودة إلى محاكي IRPF',
      about: 'من نحن',
      legal: 'إشعار قانوني',
      privacy: 'سياسة الخصوصية',
      cookies: 'ملفات الارتباط',
      contact: 'اتصل بنا',
      cookieSettings: 'إعدادات الخصوصية',
    },
    ary: {
      backToSimulator: 'رجع لمحاكي IRPF',
      about: 'شكون حنا',
      legal: 'الإشعار القانوني',
      privacy: 'سياسة الخصوصية',
      cookies: 'الكوكيز',
      contact: 'تواصل معنا',
      cookieSettings: 'إعدادات الكوكيز',
    },
    zh: {
      backToSimulator: '返回 IRPF 估算器',
      about: '关于我们',
      legal: '法律声明',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      contact: '联系我们',
      cookieSettings: 'Cookie 设置',
    },
  };

  const localizedConsent: Record<Exclude<LangCode, 'es' | 'en'>, Partial<ConsentCopy>> = {
    fr: {
      title: 'Confidentialité et cookies (RGPD / TCF v2.2)',
      summary: 'Nous utilisons le stockage local technique (localStorage) pour votre simulation et des cookies Google AdSense selon votre consentement.',
      acceptAll: 'Tout accepter',
      rejectNonEssential: 'Refuser non essentiels',
      configure: 'Configurer',
      savePreferences: 'Enregistrer',
    },
    ro: {
      title: 'Confidențialitate și cookies (RGPD / TCF v2.2)',
      summary: 'Folosim stocare locală tehnică (localStorage) pentru simulare și cookie-uri Google AdSense cu acordul tău.',
      acceptAll: 'Acceptă tot',
      rejectNonEssential: 'Respinge neesențiale',
      configure: 'Configurează',
      savePreferences: 'Salvează',
    },
    ar: {
      title: 'الخصوصية وملفات الارتباط (GDPR / TCF v2.2)',
      summary: 'نستخدم التخزين المحلي التقني (localStorage) لحفظ المحاكاة في متصفحك وملفات Google AdSense الإعلانية بموافقتك.',
      acceptAll: 'قبول الكل',
      rejectNonEssential: 'رفض غير الضرورية',
      configure: 'تخصيص',
      savePreferences: 'حفظ التفضيلات',
    },
    ary: {
      title: 'الخصوصية والكوكيز (GDPR / TCF v2.2)',
      summary: 'كنستعملو التخزين المحلي (localStorage) باش تبقى المحاكاة فالمتصفح وكوكيز Google AdSense بموافقتك.',
      acceptAll: 'قبول الكل',
      rejectNonEssential: 'رفض غير الضروري',
      configure: 'تعديل',
      savePreferences: 'حفظ',
    },
    zh: {
      title: '隐私与 Cookie 偏好 (GDPR / IAB TCF v2.2)',
      summary: '我们使用浏览器本地存储 (localStorage) 保存您的估算数据，并在您同意后使用 Google AdSense 广告 Cookie。',
      acceptAll: '全部接受',
      rejectNonEssential: '仅必要',
      configure: '设置',
      savePreferences: '保存偏好',
    },
  };

  const localizedExpanded: Record<Exclude<LangCode, 'es' | 'en'>, LegalPagesCopy['expandedEditorial']> = {
    fr: {
      stepGuideTitle: 'Comment utiliser le simulateur IRPF étape par étape',
      stepGuideIntro: 'RentaClara organise votre préparation fiscale en six étapes claires avant d’ouvrir le brouillon officiel Renta WEB : profil, salaires et activité indépendante, immobilier, placements, déductions familiales et checklist imprimable.',
      examplesTitle: 'Exemples pratiques en Espagne',
      examples: [
        {title: 'Salarié avec un employeur et don', scenario: 'Salaire brut 32 000 €, cotisations 1 980 €, retenues 4 950 € et don de 150 €.', takeaway: 'Applique les 2 000 € de frais forfaitaires, le minimum personnel de 5 550 € et la déduction de 80 % sur le don.'},
        {title: 'Propriétaire bailleur + ETF', scenario: 'Salaire 28 000 €, loyer résidentiel 10 800 € avec charges et amortissement 3 %, plus 1 800 € de plus-value.', takeaway: 'Sépare la Base Générale (avec réduction locative de 50 % ou 60 %) de la Base de l’Épargne.'},
        {title: 'Indépendant (Autónomo) + Modelo 130', scenario: 'Recettes 42 000 €, charges 8 400 €, RETA 4 100 €, retenues 4 500 € et acomptes Modelo 130 de 2 100 €.', takeaway: 'Déduit 5 % (max 2 000 €) et additionne toutes les retenues et acomptes trimestriels.'},
      ],
    },
    ro: {
      stepGuideTitle: 'Cum folosești simulatorul Renta IRPF pas cu pas',
      stepGuideIntro: 'RentaClara împarte pregătirea declarației în șase etape clare înainte de Renta WEB: profil, salariu și autonom, imobile, investiții, deduceri și rezumat printabil.',
      examplesTitle: 'Exemple practice frecvente în Spania',
      examples: [
        {title: 'Salariat cu un angajator și donație', scenario: 'Salariu brut 32.000 €, contribuții 1.980 €, rețineri 4.950 € și donație 150 €.', takeaway: 'Aplică deducerea de 2.000 €, minimul personal de 5.550 € și creditul de 80% la donații.'},
        {title: 'Proprietar cu chirie + fonduri', scenario: 'Salariu 28.000 €, chirie rezidențială 10.800 € cu cheltuieli și amortizare 3%, plus 1.800 € câștig din fonduri.', takeaway: 'Separă Baza Generală (cu reducerea de 50%/60%) de Baza de Economii.'},
        {title: 'Autonom cu Modelo 130', scenario: 'Încasări 42.000 €, cheltuieli 8.400 €, RETA 4.100 €, rețineri 4.500 € și Modelo 130 de 2.100 €.', takeaway: 'Aplică 5% cheltuieli (max 2.000 €) și adună reținerile cu plățile trimestriale.'},
      ],
    },
    ar: {
      stepGuideTitle: 'كيفية استخدام محاكي الضريبة IRPF خطوة بخطوة',
      stepGuideIntro: 'ينظم RentaClara تحضير إقرارك الضريبي في ست مراحل واضحة قبل فتح Renta WEB: الملف، العمل والعمل الحر، العقارات، الاستثمارات، الخصومات والملخص القابل للطباعة.',
      examplesTitle: 'أمثلة عملية شائعة في إسبانيا',
      examples: [
        {title: 'موظف براتب وتبرع خيري', scenario: 'راتب إجمالي 32,000 €، ضمان اجتماعي 1,980 €، اقتطاعات 4,950 € وتبرع 150 €.', takeaway: 'يطبق خصم 2,000 € العام والحد الأدنى الشخصي 5,550 € وخصم 80% للتبرع.'},
        {title: 'مالك عقار مؤجر + صناديق استثمار', scenario: 'راتب 28,000 €، إيجار سكني 10,800 € مع المصاريف والإهلاك، وربح استثماري 1,800 €.', takeaway: 'يفصل القاعدة العامة (مع تخفيض السكن 50% أو 60%) عن قاعدة الادخار.'},
        {title: 'عمل حر (Autónomo) مع Modelo 130', scenario: 'إيرادات 42,000 €، مصاريف 8,400 €، RETA 4,100 €، اقتطاعات 4,500 € ودفعات 2,100 €.', takeaway: 'يطبق خصم 5% ويجمع كل الاقتطاعات والدفعات الفصلية.'},
      ],
    },
    ary: {
      stepGuideTitle: 'كيفاش تستعمل محاكي لا رينتا IRPF خطوة بخطوة',
      stepGuideIntro: 'RentaClara كيفرق تحضير لا رينتا على ستة ديال المراحل قبل ما تفتح Renta WEB: البروفيل، الخدمة والأوطونومو، الديور والكرا، الاستثمار، الخصومات والملخص.',
      examplesTitle: 'أمثلة تطبيقية فإسبانيا',
      examples: [
        {title: 'أجير بالصالير وتبرع', scenario: 'صالير خام 32.000 €، لا سيكوريتي 1.980 €، اقتطاع 4.950 € وتبرع 150 €.', takeaway: 'كيحسب خصم 2.000 € العام والحد الأدنى 5.550 € و 80% ديال التبرع.'},
        {title: 'مول دار مكريا + استثمار', scenario: 'صالير 28.000 €، كرا سكن رئيسي 10.800 € بالمصاريف، وربح فالصناديق 1.800 €.', takeaway: 'كيفرق القاعدة العامة (بتخفيض 50%/60%) على قاعدة التوفير.'},
        {title: 'أوطونومو مع Modelo 130', scenario: 'مدخول 42.000 €، مصاريف 8.400 €، RETA 4.100 €، اقتطاعات 4.500 € ودفعات 2.100 €.', takeaway: 'كيزيد 5% مصاريف ويجمع الاقتطاعات مع الدفعات ديال 130.'},
      ],
    },
    zh: {
      stepGuideTitle: '如何分步使用西班牙 IRPF 个人所得税估算器',
      stepGuideIntro: 'RentaClara 将报税准备工作分为六个清晰步骤：个人概况、工资与个体户、房产出租、投资储蓄、抵扣项以及材料清单与 PDF 摘要，帮助您在打开官方 Renta WEB 草稿前核对所有收入与凭证。',
      examplesTitle: '西班牙常见报税情景示例',
      examples: [
        {title: '示例一：工薪族含公益捐款', scenario: '税前工资 32,000 €、社保 1,980 €、工资代扣 4,950 € 及公益捐款 150 €。', takeaway: '自动计入 2,000 € 通用扣除与 5,550 € 个人免税额，并对前 250 € 捐款按 80% 抵扣。'},
        {title: '示例二：房东长租住宅与指数基金收益', scenario: '工资 28,000 €、长租租金 10,800 €（含 IBI、物业、利息与 3% 折旧）及基金收益 1,800 €。', takeaway: '一般税基（享受 50% 或 60% 长租减免）与储蓄税基分开计税。'},
        {title: '示例三：个体户 (Autónomo) 含 Modelo 130', scenario: '营业收入 42,000 €、成本 8,400 €、RETA 4,100 €、发票代扣 4,500 € 及季度预缴 2,100 €。', takeaway: '计入 5% 简化扣除并汇总全部发票代扣与四个季度预缴税款。'},
      ],
    },
  };

  return {
    ...EN_LEGAL,
    nav: localizedNav[lang],
    consent: {...EN_LEGAL.consent, ...localizedConsent[lang]},
    expandedEditorial: localizedExpanded[lang],
  };
}

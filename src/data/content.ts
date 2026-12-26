export type Lang = 'fr' | 'ar';

export const BUSINESS = {
  phoneDisplay: '043 53 17 32',
  phoneHref: 'tel:043531732',
  // Remplacez par le numéro mobile WhatsApp Business si différent du fixe (format international sans +)
  whatsappNumber: '21343531732',
  email: 'huileriehennane@gmail.com',
  mapsUrl: 'https://share.google/ucyyOxlDXy1H7NOei',
  // Exact official Google Maps pin coordinates (Huilerie Hennane, Sabra, Tlemcen)
  gpsLat: 34.82576,
  gpsLng: -1.5267117,
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=34.82576,-1.5267117&t=m&z=16&ie=UTF8&iwloc=&output=embed',
  instagramUrl: 'https://www.instagram.com/huilerie_hennane',
  facebookUrl: 'https://www.facebook.com/share/19S9KYCedu/',
  socialHandle: '@huilerie_hennane',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface OfferItem {
  id: 'familles' | 'commercants' | 'trituration';
  badge: string;
  title: string;
  volumeTag: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
}

export interface MilestoneItem {
  period: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteCopy {
  metaTitle: string;
  brandName: string;
  brandTagline: string;
  nav: {
    process: string;
    offers: string;
    history: string;
    faq: string;
    contact: string;
    floatingLabel: string;
    langGroupLabel: string;
    whatsappCta: string;
    langSwitchLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleDeck: string;
    subtitle: string;
    primaryCta: string;
    primaryCtaShort: string;
    primaryWhatsappMsg: string;
    secondaryCta: string;
    proofs: [string, string, string];
    photoCaption: string;
    photoBadge: string;
  };
  process: {
    eyebrow: string;
    title: string;
    explanation: string;
    visualCaption: string;
    tempLabel: string;
    tempValue: string;
    steps: ProcessStep[];
  };
  offers: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pricingNote: string;
    items: OfferItem[];
  };
  history: {
    eyebrow: string;
    title: string;
    intro: string;
    statNumber: string;
    statLabel: string;
    imageAlt: string;
    imageCaption: string;
    milestones: MilestoneItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatsappDirectCta: string;
    whatsappDirectMsg: string;
    mapsDirectCta: string;
    hoursLabel: string;
    hoursValue: string;
    hoursSubtext: string;
    phoneLabel: string;
    phoneSubtext: string;
    addressLabel: string;
    addressValue: string;
    addressSubtext: string;
    socialLabel: string;
    socialSubtext: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactFieldLabel: string;
    contactFieldPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    successWhatsappCta: string;
  };
  footer: {
    slogan: string;
    copyright: string;
    location: string;
  };
}

export const CONTENT: Record<Lang, SiteCopy> = {
  fr: {
    metaTitle: "Huilerie Hennane | Moulin traditionnel à Sabra, Tlemcen depuis 1970",
    brandName: 'Huilerie Hennane',
    brandTagline: 'Sabra, Tlemcen · Depuis 1970',
    nav: {
      process: 'Procédé',
      offers: 'Offres',
      history: 'Histoire',
      faq: 'FAQ',
      contact: 'Contact',
      floatingLabel: 'Navigation des sections',
      langGroupLabel: 'Choix de la langue',
      whatsappCta: 'WhatsApp',
      langSwitchLabel: 'العربية',
      openMenuLabel: 'Ouvrir le menu',
      closeMenuLabel: 'Fermer le menu',
    },
    hero: {
      eyebrow: 'Sabra, Wilaya de Tlemcen · Fondée en 1970',
      title: 'Huilerie Hennane',
      titleDeck: 'Moulin traditionnel à Sabra, Tlemcen depuis 1970.',
      subtitle:
        'Extraction à froid sur meule en pierre et presse hydraulique à scourtins. Huile de la récolte en cours, directement du moulin.',
      primaryCta: 'Commander / Demander un tarif sur WhatsApp',
      primaryCtaShort: 'Commander sur WhatsApp',
      primaryWhatsappMsg:
        "Bonjour Huilerie Hennane, je souhaite connaître le tarif du jour et vos disponibilités pour l'huile d'olive de la récolte en cours.",
      secondaryCta: 'Itinéraire vers le moulin',
      proofs: [
        'Meule en pierre & scourtins',
        'Décantation naturelle sans filtration chimique',
        'Vente directe au moulin à Sabra',
      ],
      photoCaption: 'Bouteilles 1 L et bidons 5 L conditionnés au moulin à Sabra',
      photoBadge: 'Récolte en cours · 1L & 5L',
    },
    process: {
      eyebrow: 'Savoir-faire mécanique',
      title: 'Quatre étapes maîtrisées, du lavage à la cuve.',
      explanation:
        "Le broyage lent sur meule en pierre et le pressage hydraulique à température ambiante évitent tout échauffement de la pâte d'olive. Ce procédé mécanique doux préserve les arômes fruités du terroir de Sabra ainsi que la richesse naturelle en polyphénols et antioxydants.",
      visualCaption: "Huile d'olive vierge extraite à froid au moulin Hennane, Sabra.",
      tempLabel: 'Extraction à froid',
      tempValue: 'Sans eau chaude ni solvant',
      steps: [
        {
          number: '01',
          title: 'Réception & lavage des olives',
          description:
            "Les olives fraîchement cueillies sont triées, effeuillées et lavées à l'eau claire dès leur arrivée au moulin pour retirer feuilles et terre avant le broyage.",
        },
        {
          number: '02',
          title: 'Broyage lent à la meule en pierre',
          description:
            'Les meules en pierre écrasent les olives à vitesse réduite pour former une pâte homogène sans friction excessive, ce qui évite toute oxydation thermique.',
        },
        {
          number: '03',
          title: 'Pressage hydraulique sur scourtins',
          description:
            "La pâte est étalée sur des scourtins puis pressée progressivement par vérin hydraulique afin d'extraire le jus pur d'olive à température ambiante.",
        },
        {
          number: '04',
          title: 'Décantation naturelle en cuve',
          description:
            "L'huile repose en cuve pour se séparer naturellement de l'eau de végétation par gravité, sans filtration chimique ni additif.",
        },
      ],
    },
    offers: {
      eyebrow: 'Vente directe & service moulin',
      title: 'Nos offres et formats disponibles.',
      subtitle:
        'Pour refléter fidèlement le cours de la récolte en cours, nos tarifs sont communiqués à jour sur WhatsApp ou directement au moulin.',
      pricingNote: 'Tarif actualisé selon la campagne en cours · Sans intermédiaire',
      items: [
        {
          id: 'familles',
          badge: 'Le plus demandé',
          title: 'Familles & Particuliers',
          volumeTag: '1 L · 5 L',
          description:
            'Bidons de 5 L et bouteilles de 1 L remplis avec notre huile fraîche de la campagne en cours. Retrait direct au moulin à Sabra ou livraison possible sur la wilaya de Tlemcen.',
          highlights: [
            'Bidons alimentaires 5 L et bouteilles 1 L',
            'Huile fraîche de la récolte en cours',
            'Retrait au moulin à Sabra ou livraison sur Tlemcen',
          ],
          ctaLabel: 'Commander sur WhatsApp',
          whatsappMessage:
            "Bonjour Huilerie Hennane, je souhaite connaître le tarif du jour pour une commande particulière (bidon 5 L ou bouteille 1 L).",
          featured: true,
        },
        {
          id: 'commercants',
          badge: 'Professionnels',
          title: 'Commerçants & Gros volumes',
          volumeTag: '20 L · 50 L · 100 L+',
          description:
            "Tarifs dégressifs dès 20 L, 50 L et 100 L et plus pour les épiceries, restaurateurs et revendeurs. Paiement comptant et approvisionnement régulier durant toute la saison.",
          highlights: [
            'Tarifs dégressifs dès 20 L, 50 L et 100 L+',
            'Paiement comptant au moulin',
            'Approvisionnement régulier selon vos volumes',
          ],
          ctaLabel: 'Tarif gros sur WhatsApp',
          whatsappMessage:
            'Bonjour Huilerie Hennane, je suis commerçant / professionnel et je souhaite connaître vos tarifs dégressifs pour un gros volume (20 L, 50 L ou 100 L+).',
        },
        {
          id: 'trituration',
          badge: 'Oléiculteurs',
          title: 'Trituration à façon',
          volumeTag: 'Pressage de vos olives',
          description:
            'Apportez vos olives au moulin à Sabra. Nous assurons un pressage traditionnel soigné sur meule en pierre et scourtins, en toute transparence sur votre rendement.',
          highlights: [
            'Réception et pressage de votre récolte à Sabra',
            'Meule en pierre et presse hydraulique à scourtins',
            'Transparence totale sur le rendement obtenu',
          ],
          ctaLabel: 'Réserver un pressage',
          whatsappMessage:
            'Bonjour Huilerie Hennane, je suis oléiculteur et je souhaite réserver un passage pour faire presser mes olives au moulin à Sabra.',
        },
      ],
    },
    history: {
      eyebrow: 'Ancrage familial',
      title: 'Trois générations de meuniers à Sabra.',
      intro:
        "Depuis plus de cinquante ans, notre famille travaille les olives de Sabra et de la wilaya de Tlemcen. Au fil des récoltes, nous avons conservé un outil traditionnel fiable et une relation directe avec nos clients comme avec les oléiculteurs de la région.",
      statNumber: '50+',
      statLabel: 'Années de pressage à Sabra',
      imageAlt: "Récolte traditionnelle des olives dans la région de Tlemcen, archives familiales",
      imageCaption: 'Récolte manuelle des olives dans le terroir de Tlemcen.',
      milestones: [
        {
          period: 'Années 1970',
          title: 'Fondation à Sabra',
          description:
            'Création du moulin familial par notre grand-père à Sabra, avec les premières installations de broyage à la pierre et de pressage traditionnel.',
        },
        {
          period: 'Années 1980',
          title: 'Transmission & maîtrise du moulin',
          description:
            "Reprise de l'huilerie par le père, qui consolide la clientèle locale, accompagne les oléiculteurs de Tlemcen et perfectionne chaque étape du pressage.",
        },
        {
          period: "Aujourd'hui",
          title: '3e génération, même exigence',
          description:
            "La troisième génération dirige aujourd'hui le moulin avec la même rigueur sur la propreté, le pressage à froid et la vente directe au comptoir.",
        },
      ],
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'Réponses directes avant votre commande.',
      subtitle:
        'Conservation, pureté, fraîcheur de la récolte et retrait au moulin à Sabra : tout ce que nos clients demandent avant de commander.',
      items: [
        {
          id: 'conservation',
          question: "Comment conserver votre huile d'olive chez vous ?",
          answer:
            "Gardez votre bidon ou votre bouteille à l'abri de la lumière directe et de la chaleur, idéalement dans un placard sec entre 14 °C et 20 °C. Refermez soigneusement le bouchon après chaque usage pour limiter l'oxydation à l'air. Bien stockée, l'huile conserve ses qualités gustatives pendant 12 à 18 mois.",
        },
        {
          id: 'purete',
          question: "Quelle est la pureté et l'acidité de l'huile du moulin ?",
          answer:
            "Notre huile est un pur jus d'olive vierge, pressé à froid sur meule en pierre et scourtins, sans mélange, sans conservateur ni traitement chimique. Le travail rapide d'olives saines à température ambiante permet de maintenir naturellement une faible acidité et de préserver les polyphénols.",
        },
        {
          id: 'fraicheur',
          question: "Quelle différence entre l'huile fraîche de la récolte et une huile ancienne ?",
          answer:
            "L'huile fraîche de la campagne en cours présente un fruité net, une légère amertume et un picotement discret en gorge, signes directs de sa richesse en antioxydants naturels. Une huile ancienne devient plus douce mais perd progressivement ses arômes verts et une partie de ses polyphénols.",
        },
        {
          id: 'retrait',
          question: 'Comment se passe le retrait au moulin à Sabra ou la livraison ?',
          answer:
            "Vous pouvez venir directement au moulin (Huilerie Hennane — Sabra, Wilaya de Tlemcen) du samedi au jeudi de 08h00 à 18h00 pour retirer vos bouteilles ou bidons et goûter l'huile sur place. Pour une livraison sur la wilaya de Tlemcen ou un gros volume, écrivez-nous sur WhatsApp pour fixer le créneau et le tarif du jour.",
        },
      ],
    },
    contact: {
      eyebrow: 'Accès direct au moulin',
      title: 'Venez au moulin à Sabra ou écrivez-nous directement.',
      subtitle:
        "Pour une commande rapide, un tarif gros volume ou un rendez-vous de trituration, WhatsApp et l'appel téléphonique restent les moyens les plus directs.",
      whatsappDirectCta: 'Discuter sur WhatsApp',
      whatsappDirectMsg:
        "Bonjour Huilerie Hennane, j'aimerais avoir des renseignements sur votre huile d'olive ou vos horaires au moulin à Sabra.",
      mapsDirectCta: "Ouvrir l'itinéraire GPS",
      hoursLabel: 'Horaires du moulin',
      hoursValue: 'Samedi au Jeudi · 08h00 à 18h00',
      hoursSubtext: 'Fermé le vendredi',
      phoneLabel: 'Téléphone direct',
      phoneSubtext: 'Réponse directe au moulin durant les horaires d’ouverture',
      addressLabel: 'Adresse du moulin',
      addressValue: 'Huilerie Hennane — Sabra, Wilaya de Tlemcen, Algérie',
      addressSubtext: 'Cliquez pour lancer votre GPS vers le moulin',
      socialLabel: 'Réseaux sociaux',
      socialSubtext: 'Actualités des récoltes et campagnes de pressage',
      formTitle: 'Message rapide vers WhatsApp',
      formSubtitle: 'Remplissez vos coordonnées : le bouton ouvre WhatsApp avec votre message complet prêt à envoyer.',
      nameLabel: 'Votre nom complet',
      namePlaceholder: 'Ex. Karim Benali',
      contactFieldLabel: 'Votre numéro de téléphone',
      contactFieldPlaceholder: 'Ex. 05XX XX XX XX',
      messageLabel: 'Votre demande',
      messagePlaceholder: 'Précisez le volume souhaité (1 L, 5 L, gros volume) ou votre besoin de pressage.',
      submitLabel: 'Envoyer sur WhatsApp',
      successTitle: 'WhatsApp ouvert avec votre message',
      successBody:
        'Si la fenêtre WhatsApp ne s’est pas ouverte automatiquement sur votre appareil, cliquez sur le bouton ci-dessous.',
      successWhatsappCta: 'Ouvrir WhatsApp maintenant',
    },
    footer: {
      slogan: 'Moulin traditionnel à huile d’olive à Sabra, Tlemcen depuis 1970.',
      copyright: '© 2026 Huilerie Hennane. Tous droits réservés.',
      location: 'Huilerie Hennane — Sabra, Wilaya de Tlemcen, Algérie',
    },
  },

  ar: {
    metaTitle: 'معصرة هنان | معصرة زيتون تقليدية بصبرة، تلمسان منذ 1970',
    brandName: 'معصرة هنان',
    brandTagline: 'صبرة، تلمسان · منذ 1970',
    nav: {
      process: 'العصر',
      offers: 'العروض',
      history: 'قصتنا',
      faq: 'أسئلة',
      contact: 'التواصل',
      floatingLabel: 'التنقل بين الأقسام',
      langGroupLabel: 'اختيار اللغة',
      whatsappCta: 'واتساب',
      langSwitchLabel: 'FR',
      openMenuLabel: 'فتح القائمة',
      closeMenuLabel: 'إغلاق القائمة',
    },
    hero: {
      eyebrow: 'صبرة، ولاية تلمسان · تأسست عام 1970',
      title: 'معصرة هنان',
      titleDeck: 'معصرة زيتون تقليدية بصبرة، تلمسان منذ 1970.',
      subtitle:
        'عصر على البارد بالرحى الحجرية والمكبس الهيدروليكي بالشوامي. زيت زيتون صافي من موسم الحصاد الحالي، مباشرة من المعصرة إليكم.',
      primaryCta: 'اطلب أو استفسر عن السعر عبر واتساب',
      primaryCtaShort: 'اطلب عبر واتساب',
      primaryWhatsappMsg:
        'السلام عليكم معصرة هنان، أود الاستفسار عن سعر اليوم وتوفر زيت الزيتون من محصول هذا الموسم.',
      secondaryCta: 'موقع المعصرة على الخريطة',
      proofs: [
        'رحى حجرية وشوامي تقليدية',
        'ترسيب طبيعي دون تصفية كيميائية',
        'بيع مباشر من المعصرة في صبرة',
      ],
      photoCaption: 'قارورات 1 لتر ودلاء 5 لتر معبأة مباشرة في المعصرة بصبرة',
      photoBadge: 'محصول الموسم · 1 و 5 لتر',
    },
    process: {
      eyebrow: 'حرفة العصر التقليدي',
      title: 'أربع مراحل مضبوطة، من الغسل إلى الحوض.',
      explanation:
        'الطحن البطيء بالرحى الحجرية والعصر الهيدروليكي في درجة حرارة طبيعية يمنعان تسخين عجينة الزيتون. هذه الطريقة الميكانيكية الهادئة تحافظ على النكهة الأصيلة لتراب صبرة وعلى كامل البوليفينولات ومضادات الأكسدة الطبيعية في الزيت.',
      visualCaption: 'زيت زيتون بكر معصور على البارد في معصرة هنان بصبرة.',
      tempLabel: 'عصر على البارد',
      tempValue: 'دون ماء ساخن ودون أي إضافات',
      steps: [
        {
          number: '01',
          title: 'استقبال وغسل الزيتون',
          description:
            'يُفرز الزيتون المقطوف حديثاً ويُنقّى من الأوراق، ثم يُغسل جيداً بالماء الصافي فور وصوله إلى المعصرة لإزالة الشوائب والأتربة قبل الطحن.',
        },
        {
          number: '02',
          title: 'الطحن البطيء بالرحى الحجرية',
          description:
            'تطحن الرحى الحجرية الزيتون بسرعة هادئة للحصول على عجينة متجانسة دون احتكاك حراري، مما يحمي الزيت من الأكسدة ويحفظ رائحته الطبيعية.',
        },
        {
          number: '03',
          title: 'العصر الهيدروليكي على الشوامي',
          description:
            'تُفرش العجينة على الشوامي وتُضغط تدريجياً بالمكبس الهيدروليكي لاستخراج عصارة الزيتون النقية على البارد دون ماء ساخن أو مواد مذيبة.',
        },
        {
          number: '04',
          title: 'الترسيب الطبيعي في الأحواض',
          description:
            'يُترك الزيت ليرتاح في الأحواض حتى ينفصل طبيعياً عن الماء بفعل الجاذبية، دون تصفية كيميائية ودون أي مواد حافظة.',
        },
      ],
    },
    offers: {
      eyebrow: 'البيع المباشر وخدمة العصر',
      title: 'عروضنا والعبوات المتوفرة.',
      subtitle:
        'لأن الأسعار تواكب سوق محصول الموسم الحالي، نقدم لكم السعر المحدّث مباشرة عبر واتساب أو عند زيارتكم للمعصرة.',
      pricingNote: 'أسعار محدّثة حسب الموسم الحالي · مباشرة دون وسيط',
      items: [
        {
          id: 'familles',
          badge: 'الأكثر طلباً',
          title: 'العائلات والأفراد',
          volumeTag: '1 لتر · 5 لتر',
          description:
            'دلاء 5 لتر وقارورات 1 لتر من زيت الزيتون الطازج لمحصول هذا الموسم. الاستلام مباشرة من المعصرة في صبرة أو التوصيل داخل ولاية تلمسان.',
          highlights: [
            'دلاء غذائية 5 لتر وقارورات 1 لتر',
            'زيت طازج من حصاد الموسم الحالي',
            'الاستلام من المعصرة بصبرة أو التوصيل في تلمسان',
          ],
          ctaLabel: 'اطلب عبر واتساب',
          whatsappMessage:
            'السلام عليكم معصرة هنان، أرغب في معرفة سعر اليوم وطلب زيت الزيتون للعائلة (دلو 5 لتر أو قارورة 1 لتر).',
          featured: true,
        },
        {
          id: 'commercants',
          badge: 'التجار والمهنيون',
          title: 'التجار والكميات الكبيرة',
          volumeTag: '20 لتر · 50 لتر · 100 لتر+',
          description:
            'أسعار تفاضلية ابتداءً من 20 لتر و50 لتر و100 لتر فأكثر لأصحاب المحلات والمطاعم وتجار الجملة. دفع نقدي وتزويد منتظم طيلة موسم العصر.',
          highlights: [
            'أسعار تفاضلية من 20 لتر و50 لتر و100 لتر+',
            'دفع نقدي مباشر في المعصرة',
            'تزويد منتظم حسب احتياجكم طوال الموسم',
          ],
          ctaLabel: 'أسعار الجملة واتساب',
          whatsappMessage:
            'السلام عليكم معصرة هنان، أنا تاجر وأود الاستفسار عن أسعار الجملة للكميات الكبيرة (20 لتر أو 50 لتر أو 100 لتر فأكثر).',
        },
        {
          id: 'trituration',
          badge: 'الفلاحون ومنتجو الزيتون',
          title: 'العصر بالطلب للفلاحين',
          volumeTag: 'عصر محصولكم في المعصرة',
          description:
            'أحضروا محصولكم من الزيتون إلى معصرتنا في صبرة. نضمن لكم عصراً تقليدياً متقناً بالرحى الحجرية والشوامي مع شفافية كاملة في المردود.',
          highlights: [
            'استقبال وعصر محصول الفلاحين في صبرة',
            'رحى حجرية ومكبس هيدروليكي بالشوامي',
            'شفافية تامة في المردود وكمية الزيت المستخرجة',
          ],
          ctaLabel: 'احجز موعداً للعصر',
          whatsappMessage:
            'السلام عليكم معصرة هنان، أنا فلاح وأرغب في حجز موعد لعصر محصول الزيتون الخاص بي في معصرتكم بصبرة.',
        },
      ],
    },
    history: {
      eyebrow: 'تاريخ عائلي',
      title: 'ثلاثة أجيال في خدمة المعصرة بصبرة.',
      intro:
        'منذ أكثر من خمسين عاماً، تعمل عائلتنا على عصر زيتون صبرة وولاية تلمسان. حافظنا موسماً بعد موسم على المعصرة التقليدية وعلى علاقة ثقة مباشرة مع العائلات والتجار والفلاحين في الغرب الجزائري.',
      statNumber: '+50',
      statLabel: 'سنة من العصر التقليدي بصبرة',
      imageAlt: 'جني الزيتون بالطريقة التقليدية في منطقة تلمسان من أرشيف العائلة',
      imageCaption: 'قطف الزيتون يدوياً في بساتين ولاية تلمسان.',
      milestones: [
        {
          period: 'السبعينيات',
          title: 'التأسيس في صبرة',
          description:
            'افتتاح المعصرة العائلية على يد الجد في صبرة، بأولى تجهيزات الطحن بالرحى الحجرية والعصر التقليدي.',
        },
        {
          period: 'الثمانينيات',
          title: 'نقل الخبرة وإتقان تسيير المعصرة',
          description:
            'تولّي الوالد قيادة المعصرة وتوطيد الثقة مع الفلاحين والزبائن المحليين في تلمسان مع إتقان كل مراحل العصر.',
        },
        {
          period: 'اليوم',
          title: 'الجيل الثالث بنفس الصرامة',
          description:
            'يواصل الجيل الثالث تسيير المعصرة بنفس الحرص على النظافة، والعصر على البارد، والبيع المباشر للزبائن.',
        },
      ],
    },
    faq: {
      eyebrow: 'أسئلة متكررة',
      title: 'إجابات واضحة قبل الطلب.',
      subtitle:
        'طريقة الحفظ، النقاء والحموضة، الفرق بين زيت الموسم الجديد والقديم، والاستلام من المعصرة بصبرة.',
      items: [
        {
          id: 'conservation',
          question: 'كيف تحفظون زيت الزيتون بالشكل الصحيح في المنزل؟',
          answer:
            'احتفظوا بالدلو أو القارورة بعيداً عن أشعة الشمس المباشرة ومصادر الحرارة، في مكان جاف ومظلم بين 14 و20 درجة مئوية. أغلِقوا الغطاء بإحكام بعد كل استعمال لتقليل الأكسدة. بهذه الطريقة يحافظ الزيت على جودته وطعمه من 12 إلى 18 شهراً.',
        },
        {
          id: 'purete',
          question: 'ما مدى نقاء وحموضة زيت معصرة هنان؟',
          answer:
            'زيتنا عصارة زيتون بكر طبيعية 100%، معصورة على البارد بالرحى الحجرية والشوامي، دون خلط ودون مواد حافظة أو تصفية كيميائية. عصر الزيتون السليم سريعاً في درجة حرارة طبيعية يحافظ على حموضة منخفضة وعلى غنى الزيت بالبوليفينولات.',
        },
        {
          id: 'fraicheur',
          question: 'ما الفرق بين زيت الموسم الجديد والزيت القديم؟',
          answer:
            'زيت الموسم الحالي يتميز بنكهة قوية واضحة، ومرارة خفيفة، وحرارة لطيفة في الحلق تدل على ارتفاع نسبة مضادات الأكسدة الطبيعية. مع مرور الوقت يصبح الزيت القديم أخف طعماً لكنه يفقد تدريجياً جزءاً من عطره وفوائده.',
        },
        {
          id: 'retrait',
          question: 'كيف يتم الاستلام من المعصرة بصبرة أو التوصيل؟',
          answer:
            'يمكنكم القدوم مباشرة إلى المعصرة (معصرة هنان — صبرة، ولاية تلمسان) من السبت إلى الخميس من 08:00 إلى 18:00 للاستلام والتذوق في عين المكان. أما للتوصيل داخل ولاية تلمسان أو طلبات الجملة، فتواصلوا معنا عبر واتساب لتحديد الموعد وسعر اليوم.',
        },
      ],
    },
    contact: {
      eyebrow: 'الوصول المباشر للمعصرة',
      title: 'زورونا في المعصرة بصبرة أو تواصلوا معنا مباشرة.',
      subtitle:
        'للطلب السريع أو الاستفسار عن أسعار الجملة أو حجز موعد لعصر الزيتون، يبقى الواتساب والاتصال الهاتفي أسرع وسيلة للتواصل معنا.',
      whatsappDirectCta: 'تواصل معنا عبر واتساب',
      whatsappDirectMsg:
        'السلام عليكم معصرة هنان، أود الاستفسار عن زيت الزيتون أو أوقات العمل في المعصرة بصبرة.',
      mapsDirectCta: 'فتح المسار عبر GPS',
      hoursLabel: 'أوقات العمل',
      hoursValue: 'من السبت إلى الخميس · 08:00 إلى 18:00',
      hoursSubtext: 'مغلق يوم الجمعة',
      phoneLabel: 'الهاتف المباشر',
      phoneSubtext: 'نرد عليكم مباشرة من المعصرة خلال أوقات العمل',
      addressLabel: 'عنوان المعصرة',
      addressValue: 'معصرة هنان — صبرة، ولاية تلمسان، الجزائر',
      addressSubtext: 'اضغطوا لفتح المسار المباشر نحو المعصرة',
      socialLabel: 'مواقع التواصل الاجتماعي',
      socialSubtext: 'تابعوا أخبار موسم الحصاد والعصر في المعصرة',
      formTitle: 'رسالة سريعة إلى واتساب',
      formSubtitle: 'املؤوا بياناتكم وسيفتح واتساب مباشرة برسالتكم الكاملة جاهزة للإرسال.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: كريم بن علي',
      contactFieldLabel: 'رقم الهاتف',
      contactFieldPlaceholder: 'مثال: 05XX XX XX XX',
      messageLabel: 'رسالتكم',
      messagePlaceholder: 'اذكروا الكمية المطلوبة (1 لتر، 5 لتر، جملة) أو طلب عصر الزيتون.',
      submitLabel: 'إرسال عبر واتساب',
      successTitle: 'تم تجهيز رسالتكم على واتساب',
      successBody:
        'إذا لم تفتح نافذة واتساب تلقائياً على هاتفكم، اضغطوا على الزر أدناه لإرسالها فوراً.',
      successWhatsappCta: 'فتح واتساب الآن',
    },
    footer: {
      slogan: 'معصرة زيتون تقليدية بصبرة، تلمسان منذ 1970.',
      copyright: '© 2026 معصرة هنان. جميع الحقوق محفوظة.',
      location: 'معصرة هنان — صبرة، ولاية تلمسان، الجزائر',
    },
  },
};

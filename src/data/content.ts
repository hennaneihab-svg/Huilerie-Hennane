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

export const CONTENT_FR: SiteCopy = {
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
      photoCaption: "Huile d'olive vierge pressée à froid sur meule en pierre à Sabra, Tlemcen",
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
};

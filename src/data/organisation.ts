export const organisation = {
  fr: {
    title: 'Notre signature, l’organisation',
    intro: 'Des idées de rangement pour retrouver des espaces clairs et agréables à vivre.',
    photoNote: 'Photos d’inspiration',
    previous: 'Signature précédente',
    next: 'Signature suivante',
  },
  en: {
    title: 'Our signature approach to organisation',
    intro: 'Storage ideas for uncluttered spaces that feel good to live in.',
    photoNote: 'Inspiration photography',
    previous: 'Previous signature',
    next: 'Next signature',
  },
};

export const organisationPhotos: Record<string, {
  src: string;
  alt: { fr: string; en: string };
}> = {
  'ordre-douceur': {
    src: '/images/organisation/bibliotheque.webp',
    alt: {
      fr: 'Étagères en bois avec des paniers tressés et un vase',
      en: 'Wooden shelves with woven baskets and a vase',
    },
  },
  'chaque-chose': {
    src: '/images/organisation/penderie.webp',
    alt: {
      fr: 'Penderie blanche ouverte, avec des vêtements suspendus et des paniers',
      en: 'Open white wardrobe with hanging clothes and baskets',
    },
  },
  'ranger-mieux-vivre': {
    src: '/images/organisation/commode.webp',
    alt: {
      fr: 'Tiroir de cuisine avec des ustensiles et des textiles rangés',
      en: 'Organised kitchen drawer with utensils and textiles',
    },
  },
};

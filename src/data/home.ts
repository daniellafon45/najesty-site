import type { Locale } from './types';

export type HomeContent = {
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    location: string;
    primary: string;
    secondary: string;
  };
  consultation: { eyebrow: string; title: string; body: string; link: string };
  services: {
    heading: string;
    intro: string;
    items: { title: string; body: string; href: string; label: string }[];
  };
  work: { eyebrow: string; title: string; body: string; link: string };
  method: {
    eyebrow: string;
    title: string;
    body: string;
    steps: { title: string; body: string }[];
    link: string;
  };
  founder: { eyebrow: string; title: string; body: string; link: string };
  contact: { eyebrow: string; title: string; body: string; primary: string; secondary: string };
};

export const home = {
  fr: {
    hero: {
      eyebrow: 'Design d’intérieur et décoration',
      title: 'Des intérieurs pensés pour votre quotidien',
      body: 'Du plan d’aménagement au choix du mobilier, Najesty vous aide à créer un espace qui vous ressemble, dans votre budget.',
      location: 'À distance au Canada, en Europe et en Afrique. Sur place au Canada, selon le lieu et le projet.',
      primary: 'Demander un appel gratuit',
      secondary: 'Découvrir nos services',
    },
    consultation: {
      eyebrow: 'Consultation',
      title: 'Faisons le point en 15 minutes',
      body: 'Parlez-nous de votre espace, de vos priorités et de votre budget. Cet appel gratuit, sans engagement, vous aide à choisir le service adapté à votre projet.',
      link: 'Demander un appel gratuit',
    },
    services: {
      heading: 'Nos services',
      intro: 'Repensez une pièce, préparez une propriété pour la vente ou confiez-nous les dernières étapes de votre aménagement.',
      items: [
        {
          title: 'Design d’intérieur',
          body: 'Des plans d’aménagement, des planches d’ambiance et une liste d’achats pour prendre vos décisions avant de dépenser.',
          href: '/services/design-interieur',
          label: 'Découvrir le design d’intérieur',
        },
        {
          title: 'Décoration',
          body: 'Nous choisissons des couleurs, des matières et du mobilier qui s’accordent avec ce que vous souhaitez garder.',
          href: '/services/decoration',
          label: 'Découvrir la décoration',
        },
        {
          title: 'Home staging',
          body: 'Nous préparons votre propriété pour la mise en marché en travaillant le rangement, la lumière et la disposition du mobilier.',
          href: '/services/home-staging',
          label: 'Découvrir le home staging',
        },
        {
          title: 'Photographie',
          body: 'Des photos d’intérieur qui rendent compte du volume, de la lumière et des détails, pour votre annonce ou votre site.',
          href: '/services/photographie',
          label: 'Découvrir la photographie',
        },
        {
          title: 'Sourcing et magasinage',
          body: 'Une sélection de meubles, de luminaires et d’objets qui respectent vos dimensions, vos goûts et votre budget.',
          href: '/services/sourcing-et-magasinage',
          label: 'Découvrir le sourcing et le magasinage',
        },
        {
          title: 'Mise en place et stylisme',
          body: 'Nous disposons le mobilier, ajustons les accessoires et soignons les finitions sur place, selon votre projet.',
          href: '/services/mise-en-place-et-stylisme',
          label: 'Découvrir la mise en place et le stylisme',
        },
      ],
    },
    work: {
      eyebrow: 'Inspirations',
      title: 'Des idées à adapter à votre espace',
      body: 'Explorez des ambiances, des matières et des façons d’organiser une pièce pour préciser ce qui vous plaît.',
      link: 'Voir les inspirations',
    },
    method: {
      eyebrow: 'Notre méthode',
      title: 'Du premier échange à la mise en place',
      body: 'À distance, nous échangeons en ligne et vous validez les choix au fil du projet. Pour une mise en place au Canada, nous confirmons ce qui est possible selon le lieu et le projet.',
      steps: [
        {
          title: 'Comprendre vos besoins',
          body: 'Nous parlons de vos habitudes, de vos priorités et du budget que vous souhaitez consacrer au projet.',
        },
        {
          title: 'Définir un plan',
          body: 'Nous préparons les plans, les idées de décoration ou la sélection d’achats selon le service choisi.',
        },
        {
          title: 'Mettre le projet en place',
          body: 'Vous avancez avec nos recommandations ou nous intervenons sur place, selon la formule convenue.',
        },
      ],
      link: 'Découvrir notre méthode',
    },
    founder: {
      eyebrow: 'L’atelier',
      title: 'Najet, fondatrice de Najesty',
      body: 'Najet commence par écouter celles et ceux qui vivent dans l’espace. Son approche tient compte de vos habitudes, des objets auxquels vous tenez et de ce que vous aimeriez changer.',
      link: 'Découvrir l’atelier',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Parlons de votre espace',
      body: 'En 15 minutes, nous faisons le point sur vos besoins et votre budget. L’appel est gratuit et sans engagement.',
      primary: 'Demander un appel gratuit',
      secondary: 'Écrire à Najesty',
    },
  },
  en: {
    hero: {
      eyebrow: 'Interior design and decoration',
      title: 'Interiors designed for everyday life',
      body: 'From planning your layout to choosing furniture, Najesty helps you create a space that feels like yours and fits your budget.',
      location: 'Remote design in Canada, Europe and Africa. On-site services in Canada depend on the location and project.',
      primary: 'Request a free call',
      secondary: 'Explore our services',
    },
    consultation: {
      eyebrow: 'Consultation',
      title: 'Let’s talk for 15 minutes',
      body: 'Tell us about your space, priorities and budget. This free call, with no commitment, helps you choose the right service for your project.',
      link: 'Request a free call',
    },
    services: {
      heading: 'Our services',
      intro: 'Rethink a room, prepare a property for sale or ask us to help with the finishing touches.',
      items: [
        {
          title: 'Interior design',
          body: 'Layout plans, mood boards and a shopping list help you make decisions before you spend.',
          href: '/en/services/interior-design',
          label: 'Explore interior design',
        },
        {
          title: 'Decoration',
          body: 'We choose colours, textures and furnishings that work with the pieces you want to keep.',
          href: '/en/services/decoration',
          label: 'Explore decoration',
        },
        {
          title: 'Home staging',
          body: 'We prepare your property for the market by addressing clutter, lighting and furniture placement.',
          href: '/en/services/home-staging',
          label: 'Explore home staging',
        },
        {
          title: 'Photography',
          body: 'Interior photographs that show the proportions, light and details of a space for your listing or website.',
          href: '/en/services/photography',
          label: 'Explore photography',
        },
        {
          title: 'Sourcing and shopping',
          body: 'A selection of furniture, lighting and objects chosen to suit your dimensions, taste and budget.',
          href: '/en/services/sourcing',
          label: 'Explore sourcing and shopping',
        },
        {
          title: 'Styling and installation',
          body: 'Depending on your project, we arrange furniture, style accessories and refine the details on site.',
          href: '/en/services/styling',
          label: 'Explore styling and installation',
        },
      ],
    },
    work: {
      eyebrow: 'Inspiration',
      title: 'Ideas to make your own',
      body: 'Explore rooms, materials and ways to organise your space to get a clearer sense of what you like.',
      link: 'Explore the inspiration',
    },
    method: {
      eyebrow: 'Our process',
      title: 'From the first call to installation',
      body: 'We meet online and you review the choices as the project takes shape. For installation in Canada, we confirm what is possible for your location and project.',
      steps: [
        {
          title: 'Understand what you need',
          body: 'We talk about your routines, your priorities and what you want to spend.',
        },
        {
          title: 'Make a plan',
          body: 'We prepare plans, decoration ideas or a shopping selection based on the service you choose.',
        },
        {
          title: 'Put the plan into practice',
          body: 'You can follow our recommendations independently or have us help on site as agreed.',
        },
      ],
      link: 'See how we work',
    },
    founder: {
      eyebrow: 'The studio',
      title: 'Meet Najet, founder of Najesty',
      body: 'Najet starts by listening to the people who use the space. Her approach takes your routines, the pieces you care about and the changes you want to make into account.',
      link: 'Get to know the studio',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your space',
      body: 'In 15 minutes, we can clarify what you need and discuss your budget. The call is free, with no commitment.',
      primary: 'Request a free call',
      secondary: 'Email Najesty',
    },
  },
} satisfies Record<Locale, HomeContent>;

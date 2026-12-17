import type { Locale } from './types';

type ServiceDescription = { lead: string; body: string };

export const serviceCopy: Record<Locale, Record<string, ServiceDescription>> = {
  fr: {
    interieur: {
      lead: 'Décidez de l’aménagement, de la circulation et du mobilier avant de commander.',
      body: 'Selon votre projet, vous recevez un plan d’aménagement, une planche d’ambiance et une liste d’achats. Vous pouvez comparer les choix dans votre budget et les mettre en place à votre rythme.',
    },
    decoration: {
      lead: 'Donnez une direction claire à votre pièce en gardant les meubles et les objets auxquels vous tenez.',
      body: 'Nous harmonisons la palette, les matières et le mobilier, puis nous ciblons les achats qui apporteront une différence dans votre pièce. La sélection tient compte de vos usages et de votre budget.',
    },
    'home-staging': {
      lead: 'Préparez votre propriété pour les photos de l’annonce et les visites.',
      body: 'Nous travaillons le désencombrement, la lumière et la disposition du mobilier pour que les visiteurs puissent mieux lire les volumes et se projeter dans les pièces.',
    },
    photographie: {
      lead: 'Montrez votre espace avec des photos claires, prêtes pour une annonce, un site ou votre portfolio.',
      body: 'Nous choisissons les cadrages et la lumière pour rendre compte des volumes et des détails utiles. Ensemble, nous précisons les pièces à photographier et l’usage des images.',
    },
    sourcing: {
      lead: 'Trouvez le mobilier, les luminaires et les objets qui conviennent aux dimensions de votre pièce.',
      body: 'Nous ciblons les références selon les matières, le style et le budget de votre projet. Vous disposez d’une sélection cohérente pour comparer vos options et décider quoi acheter.',
    },
    'mise-en-place': {
      lead: 'Voyez les choix d’aménagement prendre forme dans votre espace.',
      body: 'Nous disposons le mobilier et les accessoires sur place et ajustons la composition jusque dans les finitions. Les interventions sont confirmées selon le lieu et les besoins du projet.',
    },
  },
  en: {
    interieur: {
      lead: 'Decide on the layout, circulation and furniture before you place an order.',
      body: 'Depending on your project, you receive a layout plan, a mood board and a shopping list. You can compare choices within your budget and put the plan into practice at your own pace.',
    },
    decoration: {
      lead: 'Give your room a clear direction while keeping the pieces that matter to you.',
      body: 'We bring the palette, materials and furniture together, then identify purchases that will make a difference in your room. We choose pieces that fit the way you live and the budget you set.',
    },
    'home-staging': {
      lead: 'Prepare your property for listing photography and viewings.',
      body: 'We address clutter, lighting and furniture placement so visitors can better understand the layout and imagine using the rooms.',
    },
    photographie: {
      lead: 'Show your space clearly with photographs ready for a listing, website or portfolio.',
      body: 'We choose angles and lighting to convey the proportions and details of the space. Together we identify which rooms to photograph and how you will use the images.',
    },
    sourcing: {
      lead: 'Find furniture, lighting and accessories that suit the dimensions of your room.',
      body: 'We shortlist items based on your materials, style and budget. You get a coordinated selection so you can compare options and decide what to buy.',
    },
    'mise-en-place': {
      lead: 'See your layout and styling choices come together in the room.',
      body: 'We arrange furniture and accessories on site and refine the finishing details. We confirm what can be done based on your location and the needs of the project.',
    },
  },
};

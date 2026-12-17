import { organisationPhotos } from './organisation';
import type { Locale } from './types';

const organisationSources: Record<string, string> = {
  'ordre-douceur': 'https://www.pexels.com/photo/minimalist-decoration-on-shelves-7408618/',
  'chaque-chose': 'https://www.pexels.com/photo/clothes-hanging-inside-the-white-wooden-cabinet-9646754/',
  'ranger-mieux-vivre': 'https://www.pexels.com/photo/organized-kitchen-drawer-with-cooking-utensils-37067674/',
};

export function getProjectPhoto(
  locale: Locale,
  item: { id: string; image: string; alt: string },
) {
  const photo = organisationPhotos[item.id];
  if (photo) {
    return { src: photo.src, alt: photo.alt[locale], source: organisationSources[item.id] };
  }

  return {
    src: item.image,
    alt: item.alt,
    source: item.id === 'featured' ? undefined : '/images/work/CREDITS.md',
  };
}

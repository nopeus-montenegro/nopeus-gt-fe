import { slugify } from '@/05_shared/utils/slugify';
import { SetupInclude } from '../types';

export function getSetupJsonLd(
  setup: SetupInclude,
) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://nopeus-gt.app/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Car', 'item': 'https://nopeus-gt.app/car' },
          { '@type': 'ListItem', 'position': 3, 'name': `${setup.car.manufacturer} ${setup.car.name} ${setup.car.year}`, 'item': `https://nopeus-gt.app/car/${slugify([setup.car.manufacturer, setup.car.name, setup.car.year.toString(), 'setup', setup.id])}` },
          { '@type': 'ListItem', 'position': 4, 'name': setup.title, 'item': `https://nopeus-gt.app/setup/${setup.id}` },
        ],
      },
      {
        '@type': 'TechArticle',
        '@id': `https://nopeus-gt.app/setup/${setup.id}#setup`,
        'headline': `Gran Turismo 7 setup for ${setup.car.manufacturer} ${setup.car.name} ${setup.car.year}`,
        'description': `${setup.title} by ${setup.author.name}`,
        'author': {
          '@type': 'Person',
          '@id': `https://nopeus-gt.app/${setup.author.name}#author`,
          'name': setup.author.name,
        },
        'about': [
          { '@type': 'Car', '@id': `https://nopeus-gt.app/car/${setup.car.id}#car`, 'name': `${setup.car.manufacturer} ${setup.car.name} ${setup.car.year}` },
        ],
      },
    ],
  };
}

// Accent colour ("flavor") for each project in the Flavor Spin carousel.
// Falls back to purple for any project id not listed here.
export const FLAVOR_ACCENTS = {
  matchmind: '#A668FF',
  agriergo: '#C6F26B',
  summer70: '#FFF21A',
  'icar-ciwa-niswa': '#85DADC',
  'erp-excel': '#96C4FF',
  'zamin-junction': '#D9C58B',
  'travel-culture': '#FF9B8A',
  'aurea-living': '#F8C4FF',
};

export const accentFor = (id) => FLAVOR_ACCENTS[id] || '#A668FF';

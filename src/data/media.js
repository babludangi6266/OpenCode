// Media slots for AI-generated visuals (e.g. made with Higgsfield).
//
// Drop files into /public/media/ using these names and they are picked up
// automatically. Anything missing falls back gracefully, so the site works
// before any of them exist.
//
//   public/media/hero-loop.mp4           hero background loop (16:9, ~6-10s, muted)
//   public/media/flavors/<project-id>.webp   one image per project (see ids below)
//
// Project ids: matchmind, agriergo, summer70, icar-ciwa-niswa, erp-excel,
//              zamin-junction, travel-culture, aurea-living

export const HERO_VIDEO = '/media/hero-loop.mp4';

export const flavorImage = (projectId) => `/media/flavors/${projectId}.webp`;

import type { Language } from './i18n';
import { SUPPORTED_LANDING_GUIDES } from './landing-guides-supported';
import { EDUCATIONAL_LANDING_GUIDES } from './landing-guides-educational';
import type { GuideLandingContent, GuideSlug } from './landing-guides-types';

export { GUIDE_SLUGS, GUIDE_LANDING_UI, type GuideSlug, type GuideLandingContent } from './landing-guides-types';

export function getLandingGuide(slug: GuideSlug, lang: Language = 'en'): GuideLandingContent {
  if (slug === 'rent-split-by-income' || slug === 'rent-split-for-couples') {
    const map = EDUCATIONAL_LANDING_GUIDES[slug];
    return map[lang] || map.en;
  }
  const map = SUPPORTED_LANDING_GUIDES[slug];
  return map[lang] || map.en;
}

import type { Locale } from '@/lib/i18n';

// Canopy has two front doors, like Airbnb's "find a stay" and "become a host":
//   couples  → /      and /he       (find and book a team)
//   pros     → /pros  and /he/pros  (get booked, run the event, get paid)
export type Audience = 'couples' | 'pros';

export const audienceHref = (locale: Locale, a: Audience) => {
  const home = locale === 'he' ? '/he' : '';
  return a === 'couples' ? home || '/' : `${home}/pros`;
};

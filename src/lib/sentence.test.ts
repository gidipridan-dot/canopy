import { describe, expect, it } from 'vitest';
import { toSegments, shortName } from './sentence';
import { CATEGORIES } from './categories';
import { CATEGORY_NAMES_HE } from './categoryNamesHe';
import { DICTS } from './i18n';

const text = (parts: string[]) => toSegments(parts).map((s) => s.text).join('');

describe('toSegments', () => {
  it('joins English with spaces and greys the connectors', () => {
    const s = toSegments(['DJ', 'needed in', 'Jaffa', 'on', '18/10.']);
    expect(s.map((x) => x.muted)).toEqual([false, true, false, true, false]);
    expect(text(['DJ', 'needed in', 'Jaffa', 'on', '18/10.'])).toBe('DJ needed in Jaffa on 18/10.');
  });

  it('attaches Hebrew prefixes to the next word', () => {
    expect(text(['די־ג׳יי', 'דרוש/ה ב', 'יפו', 'ב־', '18/10.'])).toBe('די־ג׳יי דרוש/ה ביפו ב־18/10.');
    expect(text(['צלם/ת סופר 8', 'דרוש/ה ל', 'חתונה בגן.'])).toBe('צלם/ת סופר 8 דרוש/ה לחתונה בגן.');
  });
});

describe('copy', () => {
  it('has a Hebrew name for every category', () => {
    for (const c of CATEGORIES) expect(CATEGORY_NAMES_HE[c.slug], c.slug).toBeTruthy();
  });

  it('has the same shape in English and Hebrew', () => {
    const { en, he } = DICTS;
    expect(he.briefs.length).toBe(en.briefs.length);
    expect(he.sides.tabs.length).toBe(en.sides.tabs.length);
    expect(he.weddings.items.length).toBe(en.weddings.items.length);
    expect(he.toolkit.tabs.length).toBe(en.toolkit.tabs.length);
    expect(he.toolkit.post.checks.length).toBe(en.toolkit.post.checks.length);
    expect(he.quotes.items.length).toBe(en.quotes.items.length);
    expect(he.available.pros.length).toBe(en.available.pros.length);
    expect(he.available.dates).toEqual(en.available.dates);
    expect(he.available.caps).toEqual(en.available.caps);
    expect(he.available.budgets.length).toBe(en.available.caps.length);
    expect(he.hero.roles.length).toBe(en.hero.roles.length);
  });

  it('shortens long category names', () => {
    expect(shortName('Jeweler (Rings)')).toBe('Jeweler');
    expect(shortName('DJ')).toBe('DJ');
  });
});

import { describe, expect, it } from 'vitest';
import { parsePost } from './parsePost';
import { CATEGORIES } from './categories';

const today = new Date('2026-12-13T12:00:00Z');

describe('parsePost', () => {
  it('reads the example post', () => {
    expect(parsePost('Looking for a photographer in Tel Aviv 10-15 March', today)).toEqual({
      categorySlug: 'photographer', city: 'Tel Aviv', startDate: '2027-03-10', endDate: '2027-03-15',
    });
  });

  it('reads Hebrew with day/month dates', () => {
    expect(parsePost('מחפש צלם בתל אביב 10-15/3', today)).toEqual({
      categorySlug: 'photographer', city: 'Tel Aviv', startDate: '2027-03-10', endDate: '2027-03-15',
    });
  });

  it('prefers specific roles over general ones', () => {
    expect(parsePost('photo booth for a wedding in Jaffa 18 oct', today).categorySlug).toBe('photo-booth');
    expect(parsePost('need a videographer', today).categorySlug).toBe('videographer-filmmaker');
    expect(parsePost('barber for the groom', today).categorySlug).toBe('barber-groom-grooming');
  });

  it('does not match short words inside longer ones', () => {
    expect(parsePost('scheduled content for a bring-your-own party', today).categorySlug).toBeNull();
    expect(parsePost('looking for a mashgiach in Jerusalem 3 apr', today)).toMatchObject({
      categorySlug: 'kashrut-supervisor', city: 'Jerusalem', startDate: '2027-04-03',
    });
  });

  it('rolls dates already past into next year, and keeps future ones this year', () => {
    expect(parsePost('DJ 20 december', today).startDate).toBe('2026-12-20');
    expect(parsePost('DJ 1 december', today).startDate).toBe('2027-12-01');
  });

  it('rejects impossible dates', () => {
    expect(parsePost('florist 31/2', today).startDate).toBeNull();
  });

  it('returns nulls for what it cannot find', () => {
    expect(parsePost('hello', today)).toEqual({ categorySlug: null, city: null, startDate: null, endDate: null });
  });

  it('only returns slugs that exist in the category list', () => {
    const slugs = new Set(CATEGORIES.map((c) => c.slug));
    const samples = ['די ג׳יי', 'דיג\'יי', 'רב לחתונה', 'photographer', 'dj', 'מגנטים', 'זיקוקים', 'חופה', 'valet', 'סקסופון', 'late night snacks', 'stage', 'kids entertainment'];
    for (const s of samples) {
      const slug = parsePost(s, today).categorySlug;
      expect(slug && slugs.has(slug), s).toBe(true);
    }
  });

  it('has 66 categories in 7 groups', () => {
    expect(CATEGORIES).toHaveLength(66);
    expect(new Set(CATEGORIES.map((c) => c.groupSlug)).size).toBe(7);
  });
});

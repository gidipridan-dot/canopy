import { describe, expect, it } from 'vitest';
import { thankYouEmail } from './thankYouEmail';

describe('thankYouEmail', () => {
  it('writes Hebrew right-to-left', () => {
    const e = thankYouEmail('he', 'couple');
    expect(e.subject).toContain('Canopy');
    expect(e.html).toContain('dir="rtl"');
    expect(e.text).toContain('תודה');
  });

  it('fits the message to who signed up', () => {
    expect(thankYouEmail('en', 'pro').text).toContain('48 hours');
    expect(thankYouEmail('en', 'venue').text).toContain('open dates');
    expect(thankYouEmail('en', 'couple').html).toContain('dir="ltr"');
  });
});

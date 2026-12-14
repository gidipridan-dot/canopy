// The thank-you email a new waitlist sign-up gets, in the language they used on the site.
import type { Locale } from './i18n';

export type Kind = 'couple' | 'pro' | 'producer' | 'venue';
export type Email = { subject: string; text: string; html: string };

const COPY: Record<Locale, { subject: string; hello: string; body: Record<Kind, string>; outro: string; sign: string }> = {
  en: {
    subject: "You're on the Canopy waitlist",
    hello: 'Thank you for joining the Canopy waitlist.',
    body: {
      couple: "We're building one place to find your whole wedding team, a crew that has worked together before, with payments held safely until delivery.",
      pro: "We're building a stage for wedding creatives: a portfolio made for weddings, briefs from couples and producers, and payment within 48 hours of the event.",
      producer: "We're building your back office: crews in minutes, live run sheets, and paying the whole crew in one tap.",
      venue: "We're building a calendar that fills your open dates with couples who match your venue.",
    },
    outro: "We're opening in Tel Aviv with a curated roster, and we'll be in touch before launch. Just reply to this email if you'd like to tell us more.",
    sign: 'The Canopy team',
  },
  he: {
    subject: 'נרשמתם לרשימת ההמתנה של Canopy',
    hello: 'תודה שהצטרפתם לרשימת ההמתנה של Canopy.',
    body: {
      couple: 'אנחנו בונים מקום אחד למצוא בו את כל הצוות של החתונה: צוות שכבר עבד יחד, והתשלום מוחזק בבטחה עד המסירה.',
      pro: 'אנחנו בונים במה ליוצרי חתונות: תיק עבודות שנבנה לחתונות, בריפים מזוגות וממפיקים, ותשלום תוך 48 שעות מהאירוע.',
      producer: 'אנחנו בונים לכם משרד אחורי: צוות בכמה דקות, לוח זמנים חי, ותשלום לכל הצוות בלחיצה אחת.',
      venue: 'אנחנו בונים יומן שממלא את התאריכים הפנויים שלכם בזוגות שמתאימים למקום.',
    },
    outro: 'אנחנו נפתחים בתל אביב עם נבחרת של אנשי מקצוע, וניצור קשר לפני ההשקה. רוצים לספר לנו עוד? פשוט השיבו למייל הזה.',
    sign: 'הצוות של Canopy',
  },
};

export function thankYouEmail(locale: Locale, kind: Kind): Email {
  const c = COPY[locale];
  const dir = locale === 'he' ? 'rtl' : 'ltr';
  const paras = [c.hello, c.body[kind], c.outro];
  const text = [...paras, '', c.sign, 'itscanopy.com'].join('\n\n');
  const p = (s: string) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.55;color:#111">${s}</p>`;
  const html = `<!doctype html><html lang="${locale}" dir="${dir}"><body style="margin:0;background:#F2F2F2;padding:32px 16px;font-family:-apple-system,'Segoe UI',Arial,sans-serif">
<div dir="${dir}" style="max-width:520px;margin:0 auto;background:#fff;border-radius:24px;padding:40px 32px;text-align:${dir === 'rtl' ? 'right' : 'left'}">
<div dir="ltr" style="font-size:22px;font-weight:600;letter-spacing:-0.04em;color:#111;margin-bottom:28px;text-align:${dir === 'rtl' ? 'right' : 'left'}">canopy</div>
${paras.map(p).join('\n')}
<p style="margin:24px 0 0;font-size:16px;color:#66666B">${c.sign}<br><a href="https://itscanopy.com${locale === 'he' ? '/he' : ''}" style="color:#7A55D6;text-decoration:none">itscanopy.com</a></p>
</div></body></html>`;
  return { subject: c.subject, text, html };
}

// Sends through Resend's HTTP API. Does nothing (returns false) when RESEND_API_KEY isn't set.
export async function sendThankYou(to: string, locale: Locale, kind: Kind): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const e = thankYouEmail(locale, kind);
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.WAITLIST_FROM ?? 'Canopy <hi@itscanopy.com>',
      to: [to],
      reply_to: 'hi@itscanopy.com',
      subject: e.subject,
      text: e.text,
      html: e.html,
    }),
  });
  if (!res.ok) console.error('[waitlist] email failed', res.status, await res.text().catch(() => ''));
  return res.ok;
}

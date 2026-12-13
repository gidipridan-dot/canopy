// Brief cards are written as sentences: facts in dark ink, connecting words in grey.
// parts alternate fact, connector, fact, connector, fact…
// A space follows each part, except after a Hebrew prefix that attaches to the next word
// (a lone ב / ל / ו / ה / מ / ש, or a part ending in a maqaf "־"), as in "דרוש/ה ב" + "תל אביב" → "דרוש/ה בתל אביב".
export type Segment = { text: string; muted: boolean };

const ATTACHES = /(^|\s)[בלוהמש]$|־$/;

export function toSegments(parts: string[]): Segment[] {
  return parts.map((p, i) => {
    const last = i === parts.length - 1;
    const space = last || ATTACHES.test(p) ? '' : ' ';
    return { text: p + space, muted: i % 2 === 1 };
  });
}

// Display name without the long parenthetical, e.g. "Jeweler (Rings)" → "Jeweler".
export const shortName = (name: string) => name.replace(/\s*\(.*\)\s*$/, '');

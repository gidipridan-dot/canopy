// Reads a free-text feed post such as
//   "Looking for a photographer in Tel Aviv 10-15 March"
//   "מחפש צלם בתל אביב 10-15/3"
// and pulls out the role (as a category slug), the city and the dates.
// It is deliberately simple and predictable. Phase 4 can add an LLM fallback for posts this misses.

export type ParsedPost = {
  categorySlug: string | null;
  city: string | null;
  startDate: string | null; // ISO yyyy-mm-dd
  endDate: string | null;   // ISO yyyy-mm-dd, same as start for one day
};

// Order matters: more specific roles first ("photo booth" before "photographer").
const ROLE_RULES: [RegExp, string][] = [
  [/photo ?booth|עמדת צילום/, 'photo-booth'],
  [/\b360\b/, '360-video-booth'],
  [/magnet|מגנט/, 'photo-magnets-station'],
  [/polaroid|instant photo|פולארויד/, 'polaroid-instant-photographer'],
  [/drone|רחפן/, 'drone-operator'],
  [/reels|stories|content creator|יוצר תוכן/, 'social-media-content-creator'],
  [/same.?day edit/, 'same-day-edit-editor'],
  [/livestream|live stream|שידור חי/, 'livestream-operator'],
  [/album|אלבום/, 'album-designer'],
  [/videograph|video|filmmaker|וידאו|צלם וידאו/, 'videographer-filmmaker'],
  [/photograph|second shooter|צלם|צלמת/, 'photographer'],
  [/day.?of|coordinator|רכז|רכזת/, 'day-of-coordinator'],
  [/planner|מתכנן|מתכננת/, 'wedding-planner'],
  [/producer|production manager|מפיק|מפיקה/, 'event-producer-production-manager'],
  [/venue manager|מנהל אולם/, 'venue-manager'],
  [/\bmc\b|\bhost\b|מנחה/, 'mc-host'],
  [/rabbi|officiant|celebrant|(^|\s)רב(\s|$)/, 'officiant'],
  [/ketubah|כתובה/, 'ketubah-artist'],
  [/lighting|תאורה|תאורן/, 'lighting-designer'],
  [/sound|\bav\b|הגברה/, 'sound-engineer-av-technician'],
  [/\bled\b|projection|מסכי לד|הקרנה/, 'led-screens-and-projection'],
  [/rigging|stage|במה/, 'stage-and-rigging'],
  [/spark|smoke|confetti|firework|זיקוק|קונפטי|אפקטים/, 'special-effects'],
  [/generator|גנרטור/, 'power-generator-supplier'],
  [/chuppah|huppah|חופה/, 'chuppah-designer'],
  [/set design|event design|מעצב|מעצבת|עיצוב אירוע/, 'event-designer-set-designer'],
  [/florist|flower|פרחים|פרחי/, 'florist'],
  [/\btent|structure|אוהל|סוכה/, 'tent-structure-supplier'],
  [/rental|furniture|השכרת ציוד|ריהוט/, 'furniture-and-equipment-rentals'],
  [/signage|print|שילוט|דפוס/, 'signage-and-print'],
  [/\bdj\b|די.?ג['׳]?יי|דיג'יי/, 'dj'],
  [/\bband\b|להקה/, 'live-band'],
  [/violin|\bsax|strings|כינור|סקסופון|כלי מיתר/, 'ceremony-musicians'],
  [/singer|זמר|זמרת/, 'singer'],
  [/dancer|performer|רקדנ/, 'dancers-performers'],
  [/hype|dance leader|מרקיד|הרקדה/, 'party-hype-team-dance-leaders'],
  [/magician|stand.?up|קוסם|סטנדאפ/, 'magician-stand-up-live-entertainment'],
  [/live paint|צייר|ציירת/, 'live-painter'],
  [/kids entertain|הפעלה לילדים|מפעיל/, 'kids-entertainment'],
  [/cater|קייטרינג/, 'caterer'],
  [/mashgiach|kashrut|משגיח|כשרות/, 'kashrut-supervisor'],
  [/\bbar\b|bartend|mixolog|ברמן|בר אלכוהול/, 'bar-service-mixologist'],
  [/coffee|barista|קפה|בריסטה/, 'coffee-cart-barista'],
  [/cake|pastry|עוגה|קונדיטור/, 'wedding-cake-pastry-chef'],
  [/dessert|קינוחים|שולחן מתוקים/, 'dessert-table'],
  [/food truck|live station|פודטראק|עמדות חיות/, 'food-trucks-live-stations'],
  [/late.?night|midnight snack|נשנושי לילה/, 'late-night-snacks'],
  [/waiter|waitstaff|server|מלצר|מלצרים/, 'waitstaff'],
  [/gown|bridal dress|wedding dress|שמלת כלה|מעצבת שמלות/, 'bridal-gown-designer'],
  [/suit|tailor|חליפה|חייט/, 'grooms-suit-tailor'],
  [/makeup|איפור|מאפרת/, 'makeup-artist'],
  [/barber/, 'barber-groom-grooming'],
  [/hair|שיער|מעצבת שיער/, 'hair-stylist'],
  [/jewel|\brings?\b|טבעת|טבעות|תכשיט/, 'jeweler'],
  [/invitation|stationery|הזמנות/, 'invitation-stationery-designer'],
  [/rsvp|אישורי הגעה/, 'rsvp-and-guest-management-service'],
  [/seating|הושבה/, 'seating-chart-planner'],
  [/shuttle|transport|הסעות|הסעה/, 'guest-transportation-shuttles'],
  [/valet|ואלה/, 'valet-parking'],
  [/security|guard|אבטחה|מאבטח/, 'security'],
  [/paramedic|first aid|חובש|מגן דוד/, 'paramedic-first-aid'],
  [/babysit|kids corner|בייביסיטר|פינת ילדים/, 'babysitting-kids-corner'],
  [/cleaning|ניקיון/, 'cleaning-crew'],
  [/insurance|ביטוח/, 'event-insurance'],
  [/hotel|accommodation|מלון|לינה/, 'hotel-accommodation-coordinator'],
  [/favou?rs|welcome bag|מתנות לאורחים/, 'favors-and-welcome-bags'],
];

const CITY_RULES: [RegExp, string][] = [
  [/tel.?aviv|תל.?אביב|ת"א/, 'Tel Aviv'],
  [/jaffa|yafo|יפו/, 'Jaffa'],
  [/herzliya|הרצליה/, 'Herzliya'],
  [/caesarea|קיסריה/, 'Caesarea'],
  [/jerusalem|ירושלים/, 'Jerusalem'],
  [/haifa|חיפה/, 'Haifa'],
  [/ramat.?gan|רמת.?גן/, 'Ramat Gan'],
  [/sharon|השרון/, 'Sharon'],
  [/italy|איטליה/, 'Italy'],
  [/greece|יוון/, 'Greece'],
  [/portugal|פורטוגל/, 'Portugal'],
];

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
  ינואר: 1, פברואר: 2, מרץ: 3, מרס: 3, אפריל: 4, מאי: 5, יוני: 6, יולי: 7, אוגוסט: 8, ספטמבר: 9, אוקטובר: 10, נובמבר: 11, דצמבר: 12,
};
const MONTH_RE = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|ינואר|פברואר|מרץ|מרס|אפריל|מאי|יוני|יולי|אוגוסט|ספטמבר|אוקטובר|נובמבר|דצמבר)[a-z]*';

const pad = (n: number) => String(n).padStart(2, '0');

// Dates without a year go to the next time that day comes around.
function toIso(day: number, month: number, today: Date, explicitYear?: number): string | null {
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  let year = explicitYear ?? today.getFullYear();
  const todayIso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  let iso = `${year}-${pad(month)}-${pad(day)}`;
  if (explicitYear === undefined && iso < todayIso) {
    year += 1;
    iso = `${year}-${pad(month)}-${pad(day)}`;
  }
  const d = new Date(`${iso}T00:00:00Z`);
  if (d.getUTCMonth() + 1 !== month) return null; // e.g. 31 Feb
  return iso;
}

function parseDates(x: string, today: Date): [string | null, string | null] {
  // "10-15 march" / "10–15 מרץ"
  let m = x.match(new RegExp(`(\\d{1,2})\\s*[-–]\\s*(\\d{1,2})\\s*(?:ב|of\\s+)?${MONTH_RE}`));
  if (m) {
    const mon = MONTHS[m[3].slice(0, 3)] ?? MONTHS[m[3]];
    const a = toIso(+m[1], mon, today), b = toIso(+m[2], mon, today);
    if (a && b) return [a, b < a ? a : b];
  }
  // "march 10-15"
  m = x.match(new RegExp(`${MONTH_RE}\\s*(\\d{1,2})\\s*[-–]\\s*(\\d{1,2})`));
  if (m) {
    const mon = MONTHS[m[1].slice(0, 3)] ?? MONTHS[m[1]];
    const a = toIso(+m[2], mon, today), b = toIso(+m[3], mon, today);
    if (a && b) return [a, b < a ? a : b];
  }
  // "10-15/3" (Israeli day/month)
  m = x.match(/(\d{1,2})\s*[-–]\s*(\d{1,2})\s*[./](\d{1,2})(?:[./](\d{2,4}))?/);
  if (m) {
    const y = m[4] ? (m[4].length === 2 ? 2000 + +m[4] : +m[4]) : undefined;
    const a = toIso(+m[1], +m[3], today, y), b = toIso(+m[2], +m[3], today, y);
    if (a && b) return [a, b < a ? a : b];
  }
  // "18 oct" / "18 באוקטובר"
  m = x.match(new RegExp(`(\\d{1,2})\\s*(?:ב|of\\s+)?${MONTH_RE}`));
  if (m) {
    const a = toIso(+m[1], MONTHS[m[2].slice(0, 3)] ?? MONTHS[m[2]], today);
    if (a) return [a, a];
  }
  // "oct 18"
  m = x.match(new RegExp(`${MONTH_RE}\\s*(\\d{1,2})\\b`));
  if (m) {
    const a = toIso(+m[2], MONTHS[m[1].slice(0, 3)] ?? MONTHS[m[1]], today);
    if (a) return [a, a];
  }
  // "18/10" or "18.10.2027"
  m = x.match(/\b(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?\b/);
  if (m) {
    const y = m[3] ? (m[3].length === 2 ? 2000 + +m[3] : +m[3]) : undefined;
    const a = toIso(+m[1], +m[2], today, y);
    if (a) return [a, a];
  }
  return [null, null];
}

export function parsePost(text: string, today: Date = new Date()): ParsedPost {
  const x = text.toLowerCase();
  const categorySlug = ROLE_RULES.find(([re]) => re.test(x))?.[1] ?? null;
  const city = CITY_RULES.find(([re]) => re.test(x))?.[1] ?? null;
  const [startDate, endDate] = parseDates(x, today);
  return { categorySlug, city, startDate, endDate };
}

export function isComplete(p: ParsedPost) {
  return Boolean(p.categorySlug && p.city && p.startDate);
}

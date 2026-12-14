// All landing-page words, in English and Hebrew. One place to edit copy.
// Sentence-style briefs: `parts` alternate fact / connecting word / fact…; connecting words show in grey.

export type Locale = 'en' | 'he';
export const LOCALES: Locale[] = ['en', 'he'];
export const dirOf = (l: Locale) => (l === 'he' ? 'rtl' : 'ltr');
export const homeOf = (l: Locale) => (l === 'he' ? '/he' : '/');

export type Brief = { who: string; meta?: string; initials: string; tint: string; ink: string; parts: string[] };
export type SideTab = { label: string; title: string; points: string[]; chipA: string; chipAMeta: string; chipB: string; chipBMeta: string };

const en = {
  meta: {
    title: 'Canopy — couples, venues and creatives under one canopy',
    description: 'One place to find, book and run the whole crew of a wedding. Launching in Tel Aviv.',
  },
  nav: { how: 'How it works', pros: 'For pros', join: 'Join the waitlist', joinShort: 'Join', other: 'עברית', otherLabel: 'הצג את האתר בעברית' },
  hero: {
    title: 'Bringing Couples, Venues and Creatives Under One Canopy',
    before: 'Find the perfect',
    after: 'here',
    roles: ['Wedding Photographer', 'DJ', 'Venue', 'Event Producer', 'Florist', 'Videographer', 'Bar Team'],
    arrow: 'Join the waitlist',
    photo: 'Wedding photo',
  },
  briefs: [
    { who: 'Maya & Tom', initials: 'MT', tint: '#F4D9C6', ink: '#6B3F22', parts: ['Wedding Photographer', 'needed in', 'Tel Aviv', 'on', '06/12.'] },
    { who: 'Port Loft', meta: 'Venue', initials: 'PL', tint: '#D7E3D2', ink: '#2F4A28', parts: ['Saturday 14/09', 'just opened for', 'bookings.'] },
    { who: 'Noa Ben-David', meta: 'Event Producer', initials: 'NB', tint: '#E3DBF5', ink: '#45366E', parts: ['DJ', 'needed in', 'Jaffa', 'on', '18/10.'] },
    { who: 'Lior Katz', meta: 'Photographer, Director', initials: 'LK', tint: '#F5E3B8', ink: '#5C4510', parts: ['Super 8 Filmmaker', 'needed for a', 'garden wedding.'] },
    { who: 'Dana & Shai', initials: 'DS', tint: '#F2C9C4', ink: '#6A2A22', parts: ['Florist', 'needed in', 'Caesarea', 'on', '02/11.'] },
  ] as Brief[],
  stats: {
    before: 'One canopy for',
    after: 'kinds of wedding pros',
    categories: 'Categories',
    paid: 'To get paid',
    room: 'Room for the whole day',
    categoriesLabel: 'Categories',
  },
  sides: {
    eyebrow: 'One canopy. Everyone on it.',
    title: 'Built for every side of the day.',
    tabs: [
      { label: 'Couples', title: 'Your whole team, in one place.', points: ['A curated team that has worked together before', 'One budget, one timeline, one chat', 'Payments held safely until delivery'], chipA: 'Photographer · Lior K.', chipAMeta: 'Booked', chipB: 'DJ · 3 offers', chipBMeta: 'Compare' },
      { label: 'Producers', title: 'Your back office, finally.', points: ['Build a crew in minutes', 'Live run sheets and call times', 'Pay the whole crew in one tap'], chipA: 'Crew for 06/12', chipAMeta: '8 / 8 confirmed', chipB: 'Crew payouts', chipBMeta: 'Ready' },
      { label: 'Venues', title: 'Fill your open dates.', points: ['Couples who match your venue', 'A calendar that sells open dates', 'Manage your preferred vendors'], chipA: 'Saturday 14/09', chipAMeta: '3 requests', chipB: 'Preferred vendors', chipBMeta: '12' },
      { label: 'Creatives', title: 'Your stage, and your next job.', points: ['A portfolio made for weddings', 'Briefs from couples and producers', 'Paid within 48 hours of the event'], chipA: 'New brief · Jaffa', chipAMeta: '18/10', chipB: 'Payout', chipBMeta: 'Sent' },
    ] as SideTab[],
  },
  steps: [
    { n: '01', title: 'Post your date', body: 'Tell us the day, the place and the feel. Matching pros apply.' },
    { n: '02', title: 'Build your team', body: 'Pick a crew that has worked together before. Book in one tap.' },
    { n: '03', title: 'Run the day', body: 'One event room for the run sheet, the crew and every payment.' },
  ],
  weddings: {
    eyebrow: 'Real weddings',
    title: 'Every frame, credited to its crew.',
    prev: 'Previous wedding',
    next: 'Next wedding',
    items: [
      { title: 'Under the veil · Golden hour', credit: 'Weddings by FAM · Photography' },
      { title: 'The dress, from below', credit: 'Weddings by FAM · Photography' },
      { title: 'When the party starts', credit: 'Weddings by FAM · Photography' },
      { title: 'Guests in the garden', credit: 'Weddings by FAM · Photography' },
      { title: 'Desert, just the two of them', credit: 'Weddings by FAM · Photography' },
    ],
  },
  featured: {
    eyebrow: 'Meet the crew',
    title: 'The people who make the day.',
    pros: [
      {
        slug: 'omri-bar',
        name: 'Omri Bar',
        role: 'Chef · Catering',
        quote: 'I don’t see catering as just a way to serve food at an event, but as a chance to open an extraordinary restaurant anywhere in the world, even where there is nothing to build on.',
        body: 'Every event is built from scratch, from the place, the season, the ingredients and the people celebrating. Open fire, traditional techniques and original ways of serving: a one-of-a-kind culinary world that exists in one place, for one night, and stays in memory long after.',
        instagram: 'chef.omri',
        photo: 'Omri Bar at work',
      },
      {
        slug: 'itay-silberstein',
        name: 'Etai Silberstein',
        role: 'DJ',
        quote: 'Ready for any mission, anywhere in the world.',
        body: 'From a garden in Tel Aviv to a villa abroad, Etai brings the decks and the dance floor with him. He reads the room, listens to the couple and builds the night set by set, so it feels like theirs and nobody else’s.',
        instagram: '',
        photo: 'Etai Silberstein at the decks',
      },
      {
        slug: 'alice-david',
        name: 'Alice David',
        role: 'Cake designer',
        quote: 'Special cakes, designed for one celebration.',
        body: 'Alice designs special cakes for weddings and events: tall, generous and full of fresh fruit and cream, made to be the moment everyone gathers around.',
        instagram: '',
        photo: 'A layered fruit and cream cake by Alice David',
      },
    ],
  },
  showcase: {
    title: 'A stage for every creative behind the day.',
    body: 'Every Canopy profile shows the work and the people who made it, so couples hire with confidence and creatives get the credit they earned.',
    cardTitle: 'Garden wedding, shot on film',
    who: 'Weddings by FAM',
    role: 'Photography & film',
    photo: 'Wedding photo by Weddings by FAM',
  },
  toolkit: {
    eyebrow: 'Features',
    title: 'A do-it-all app for the whole wedding.',
    tabs: ['For couples', 'For pros'],
    post: { title: 'Post what you need in seconds', body: 'Write it the way you would say it. Canopy reads the role, the place and the date.', ask: 'Who are you looking for?', checks: ['Photographer', 'in Tel Aviv', 'on 18/10', 'for a garden wedding'] },
    chat: { title: 'Message the crew', body: 'Talk to pros who fit your day. Contact details open once you book.', who: 'Lior K.', meta: 'Photographer · Tel Aviv', them: 'Loved your story! I’m free on 18/10 and I know the venue well.', you: 'Amazing. Could you send a quote for 8 hours?' },
    crews: { title: 'Crews that already work together', body: 'Curated teams who have shared a dance floor before, so the day runs smoothly.', spot: 'Spotlight', labels: ['Photo & film', 'Music', 'Design & flowers'], view: 'View' },
    brief: { title: 'Briefs that fit your calendar', body: 'Jobs from couples and producers, matched to where you work and when you are free.', parts: ['Second Shooter', 'needed in', 'Caesarea', 'on', '02/11.'], rate: '₪2,500/day', cta: 'I’m available' },
    pay: { title: 'Paid within 48 hours', body: 'Deposits are held safely by the payment provider and released to you after the event.', label: 'Released to you', amount: '₪6,600', who: 'Maya & Tom', date: '06/12' },
    credit: { title: 'Credits that build your name', body: 'Every wedding on Canopy adds verified credits and “worked together” counts to your profile.', name: 'Noa B.', role: 'DJ', stats: [['Verified credits', '24'], ['Worked with Lior K.', '6×'], ['Rating', '4.9']] },
  },
  quotes: {
    title: 'What people will say.',
    note: 'Sample quotes, for the layout only. Real words from couples and pros will replace them before launch.',
    items: [
      { quote: 'We posted one line and by the evening had a photographer, a DJ and a florist who already knew each other.', who: 'A couple', role: 'Married in Jaffa' },
      { quote: 'My credits finally follow my work. Couples see the weddings I actually shot, with the crew I shot them with.', who: 'A photographer', role: 'The Sharon' },
      { quote: 'I build a crew in an hour instead of a week, and on the day everyone works from the same run sheet.', who: 'An event producer', role: 'Tel Aviv' },
      { quote: 'Planning from abroad felt impossible. One room for the whole crew made it feel close.', who: 'A couple', role: 'Marrying in Italy' },
      { quote: 'Paid two days after the wedding, without chasing anyone. That alone changed my month.', who: 'A DJ', role: 'Tel Aviv' },
      { quote: 'Our open dates now fill with couples who are actually ready to book.', who: 'A venue', role: 'Caesarea' },
    ],
  },

  room: {
    eyebrow: 'The event room',
    title: 'Everyone on the same page. Down to the minute.',
    header: 'Maya & Tom · Saturday 06/12 · Run sheet',
    rows: [
      ['15:00', 'Crew call · Venue load-in', 'Producer'],
      ['16:30', 'Getting ready · Bride', 'Photo + Film'],
      ['18:00', 'Reception opens', 'Bar · DJ'],
      ['19:30', 'Chuppah', 'Everyone'],
      ['20:15', 'First dance', 'DJ · Film'],
    ],
    crew: 'Crew',
    payments: 'Payments',
    held: 'Deposits held safely',
    released: 'Released to the crew after the event',
  },
  trust: {
    title: 'Safer for everyone.',
    items: [
      { title: 'Protected payments', body: 'Deposits are held until the work is delivered.' },
      { title: 'Replacement guarantee', body: 'If a booked pro cancels, we find one of the same level.' },
      { title: 'Paid in 48 hours', body: 'Pros get paid right after the event. No chasing.' },
      { title: 'Verified reviews', body: 'Only couples who booked here can leave a review.' },
    ],
  },
  join: {
    eyebrow: 'Photographers, DJs, producers, venues, florists, crew, and couples',
    title: 'Be first under the canopy.',
    body: 'We are opening in Tel Aviv with a curated roster. Join the waitlist and we will reach out before launch.',
    form: {
      who: 'Who are you?',
      options: { couple: "We're getting married", pro: "I'm a creative or crew", producer: "I'm a producer or planner", venue: 'I run a venue' },
      email: 'Email',
      emailPh: 'you@example.com',
      city: 'City',
      cityPh: 'City (optional)',
      submit: 'Join the waitlist',
      pending: 'Joining…',
    },
  },
  closing: { title: 'Every wedding deserves a great crew.', cta: 'Join the waitlist', photo: 'Full-width wedding photo' },
  footer: { launching: 'Launching in Tel Aviv · Coming worldwide' },
};

export type Dict = typeof en;

const he: Dict = {
  meta: {
    title: 'Canopy — זוגות, מקומות אירוע ויוצרים תחת חופה אחת',
    description: 'מקום אחד למצוא, להזמין ולנהל את כל הצוות של החתונה. עולים לאוויר בתל אביב.',
  },
  nav: { how: 'איך זה עובד', pros: 'לאנשי מקצוע', join: 'הצטרפו לרשימת ההמתנה', joinShort: 'הצטרפו', other: 'English', otherLabel: 'View the site in English' },
  hero: {
    title: 'מביאים זוגות, מקומות אירוע ויוצרים תחת חופה אחת',
    before: 'כאן תמצאו',
    after: 'מושלם',
    roles: ['צלם חתונות', 'די־ג׳יי', 'מקום לאירוע', 'מפיק אירועים', 'מעצב פרחים', 'צלם וידאו', 'צוות בר'],
    arrow: 'הצטרפו לרשימת ההמתנה',
    photo: 'תמונה מחתונה',
  },
  briefs: [
    { who: 'מאיה ותום', initials: 'מת', tint: '#F4D9C6', ink: '#6B3F22', parts: ['צלם/ת חתונות', 'דרוש/ה ב', 'תל אביב', 'ב־', '06/12.'] },
    { who: 'פורט לופט', meta: 'מקום אירוע', initials: 'פל', tint: '#D7E3D2', ink: '#2F4A28', parts: ['שבת 14/09', 'נפתחה', 'להזמנות.'] },
    { who: 'נועה בן־דוד', meta: 'מפיקת אירועים', initials: 'נב', tint: '#E3DBF5', ink: '#45366E', parts: ['די־ג׳יי', 'דרוש/ה ב', 'יפו', 'ב־', '18/10.'] },
    { who: 'ליאור כץ', meta: 'צלם ובמאי', initials: 'לכ', tint: '#F5E3B8', ink: '#5C4510', parts: ['צלם/ת סופר 8', 'דרוש/ה ל', 'חתונה בגן.'] },
    { who: 'דנה ושי', initials: 'דש', tint: '#F2C9C4', ink: '#6A2A22', parts: ['מעצב/ת פרחים', 'דרוש/ה ב', 'קיסריה', 'ב־', '02/11.'] },
  ],
  stats: {
    before: 'חופה אחת ל־',
    after: 'סוגים של אנשי מקצוע לחתונה',
    categories: 'קטגוריות',
    paid: 'עד שמקבלים תשלום',
    room: 'חדר אחד לכל היום',
    categoriesLabel: 'קטגוריות',
  },
  sides: {
    eyebrow: 'חופה אחת. כולם מתחתיה.',
    title: 'בנוי לכל מי שעושה את היום.',
    tabs: [
      { label: 'זוגות', title: 'כל הצוות שלכם, במקום אחד.', points: ['צוות נבחר שכבר עבד יחד', 'תקציב אחד, לוח זמנים אחד, צ׳אט אחד', 'התשלום מוחזק בבטחה עד המסירה'], chipA: 'צלם · ליאור כ.', chipAMeta: 'הוזמן', chipB: 'די־ג׳יי · 3 הצעות', chipBMeta: 'השוואה' },
      { label: 'מפיקים', title: 'סוף סוף, משרד אחורי אמיתי.', points: ['בונים צוות בכמה דקות', 'לוח זמנים חי ושעות הגעה', 'משלמים לכל הצוות בלחיצה אחת'], chipA: 'צוות ל־06/12', chipAMeta: '8 / 8 אישרו', chipB: 'תשלומים לצוות', chipBMeta: 'מוכן' },
      { label: 'מקומות אירוע', title: 'ממלאים את התאריכים הפנויים.', points: ['זוגות שמתאימים למקום שלכם', 'יומן שמוכר תאריכים פנויים', 'ניהול ספקים מועדפים'], chipA: 'שבת 14/09', chipAMeta: '3 פניות', chipB: 'ספקים מועדפים', chipBMeta: '12' },
      { label: 'יוצרים', title: 'הבמה שלכם, והעבודה הבאה.', points: ['תיק עבודות שנבנה לחתונות', 'בריפים מזוגות וממפיקים', 'תשלום תוך 48 שעות מהאירוע'], chipA: 'בריף חדש · יפו', chipAMeta: '18/10', chipB: 'תשלום', chipBMeta: 'נשלח' },
    ],
  },
  steps: [
    { n: '01', title: 'מפרסמים את התאריך', body: 'מספרים לנו מתי, איפה ובאיזו אווירה. אנשי מקצוע מתאימים פונים אליכם.' },
    { n: '02', title: 'בונים את הצוות', body: 'בוחרים צוות שכבר עבד יחד. מזמינים בלחיצה אחת.' },
    { n: '03', title: 'מנהלים את היום', body: 'חדר אירוע אחד ללוח הזמנים, לצוות ולכל התשלומים.' },
  ],
  weddings: {
    eyebrow: 'חתונות אמיתיות',
    title: 'כל פריים, עם הקרדיט לצוות שלו.',
    prev: 'החתונה הקודמת',
    next: 'החתונה הבאה',
    items: [
      { title: 'מתחת להינומה · שעת זהב', credit: 'Weddings by FAM · צילום' },
      { title: 'השמלה, מלמטה', credit: 'Weddings by FAM · צילום' },
      { title: 'כשהמסיבה מתחילה', credit: 'Weddings by FAM · צילום' },
      { title: 'אורחים בגינה', credit: 'Weddings by FAM · צילום' },
      { title: 'מדבר, רק שניהם', credit: 'Weddings by FAM · צילום' },
    ],
  },
  featured: {
    eyebrow: 'הכירו את הצוות',
    title: 'האנשים שעושים את היום.',
    pros: [
      {
        slug: 'omri-bar',
        name: 'עמרי בר',
        role: 'שף · קייטרינג',
        quote: 'אני לא רואה בקייטרינג שלי רק דרך להגיש אוכל באירוע, אלא הזדמנות להקים מסעדה יוצאת דופן בכל מקום בעולם, גם במקום שאין בו שום תשתית.',
        body: 'כל אירוע נבנה מאפס, מתוך חיבור לסביבה, לעונתיות, לחומרי הגלם ולאנשים שחוגגים בו. אש גלויה, טכניקות מסורתיות ודרכי הגשה מקוריות: עולם קולינרי חד־פעמי, שקיים במקום אחד, לערב אחד, ומשאיר זיכרון הרבה אחרי שהאירוע נגמר.',
        instagram: 'chef.omri',
        photo: 'עמרי בר בעבודה',
      },
      {
        slug: 'itay-silberstein',
        name: 'איתי זילברשטיין',
        role: 'די־ג׳יי',
        quote: 'מוכן לכל משימה, בכל מקום בעולם.',
        body: 'מגינה בתל אביב ועד וילה בחו״ל, איתי מביא איתו את העמדה ואת רחבת הריקודים. הוא קורא את הקהל, מקשיב לזוג ובונה את הלילה סט אחרי סט, כך שהוא מרגיש שלהם ושל אף אחד אחר.',
        instagram: '',
        photo: 'איתי זילברשטיין על העמדה',
      },
      {
        slug: 'alice-david',
        name: 'אליס דוד',
        role: 'מעצבת עוגות',
        quote: 'עוגות מיוחדות, שמעוצבות לחגיגה אחת.',
        body: 'אליס מעצבת עוגות מיוחדות לחתונות ולאירועים: גבוהות, נדיבות, מלאות פירות טריים וקרם, כאלה שכולם מתאספים סביבן.',
        instagram: '',
        photo: 'עוגת שכבות עם פירות וקרם של אליס דוד',
      },
    ],
  },
  showcase: {
    title: 'במה לכל יוצר שעושה את היום.',
    body: 'כל פרופיל ב-Canopy מציג את העבודה ואת האנשים שעשו אותה, כך שזוגות מזמינים בביטחון ויוצרים מקבלים את הקרדיט שמגיע להם.',
    cardTitle: 'חתונה בגינה, מצולמת בפילם',
    who: 'Weddings by FAM',
    role: 'צילום ווידאו',
    photo: 'תמונת חתונה של Weddings by FAM',
  },
  toolkit: {
    eyebrow: 'מה יש בפנים',
    title: 'אפליקציה אחת שעושה את כל החתונה.',
    tabs: ['לזוגות', 'לאנשי מקצוע'],
    post: { title: 'מפרסמים מה צריך, בשניות', body: 'כותבים כמו שמדברים. Canopy מבינה את התפקיד, המקום והתאריך.', ask: 'את מי אתם מחפשים?', checks: ['צלם/ת', 'בתל אביב', 'ב־18/10', 'לחתונה בגינה'] },
    chat: { title: 'מדברים עם הצוות', body: 'משוחחים עם אנשי מקצוע שמתאימים ליום שלכם. פרטי הקשר נפתחים אחרי ההזמנה.', who: 'ליאור כ.', meta: 'צלם · תל אביב', them: 'אהבתי את הסיפור שלכם! אני פנוי ב־18/10 ומכיר את המקום טוב.', you: 'מעולה. אפשר הצעת מחיר ל־8 שעות?' },
    crews: { title: 'צוותים שכבר עבדו יחד', body: 'צוותים נבחרים שכבר חלקו רחבה, כדי שהיום יזרום.', spot: 'בזרקור', labels: ['צילום ווידאו', 'מוזיקה', 'עיצוב ופרחים'], view: 'לצפייה' },
    brief: { title: 'בריפים שמתאימים ליומן שלך', body: 'עבודות מזוגות וממפיקים, לפי איפה שאתה עובד ומתי אתה פנוי.', parts: ['צלם/ת שני/ה', 'דרוש/ה ב', 'קיסריה', 'ב־', '02/11.'], rate: '₪2,500 ליום', cta: 'אני פנוי/ה' },
    pay: { title: 'תשלום תוך 48 שעות', body: 'המקדמות מוחזקות בבטחה אצל חברת התשלומים ומשתחררות אליך אחרי האירוע.', label: 'שוחרר אליך', amount: '₪6,600', who: 'מאיה ותום', date: '06/12' },
    credit: { title: 'קרדיטים שבונים לך שם', body: 'כל חתונה ב-Canopy מוסיפה לפרופיל שלך קרדיטים מאומתים ו״עבדנו יחד״.', name: 'נועה ב.', role: 'די־ג׳יי', stats: [['קרדיטים מאומתים', '24'], ['עבדה עם ליאור כ.', '6×'], ['דירוג', '4.9']] },
  },
  quotes: {
    title: 'מה יגידו עלינו.',
    note: 'ציטוטים לדוגמה, לעיצוב בלבד. לפני ההשקה יבואו במקומם מילים אמיתיות של זוגות ואנשי מקצוע.',
    items: [
      { quote: 'כתבנו שורה אחת, ועד הערב היו לנו צלם, די־ג׳יי ומעצבת פרחים שכבר מכירים אחד את השני.', who: 'זוג', role: 'התחתנו ביפו' },
      { quote: 'סוף סוף הקרדיטים הולכים אחרי העבודה שלי. זוגות רואים חתונות שבאמת צילמתי, עם הצוות שצילמתי איתו.', who: 'צלם', role: 'השרון' },
      { quote: 'אני מרכיבה צוות בשעה במקום בשבוע, וביום עצמו כולם עובדים מאותו לוח זמנים.', who: 'מפיקת אירועים', role: 'תל אביב' },
      { quote: 'לתכנן מחו״ל נראה בלתי אפשרי. חדר אחד לכל הצוות גרם לזה להרגיש קרוב.', who: 'זוג', role: 'מתחתנים באיטליה' },
      { quote: 'קיבלתי תשלום יומיים אחרי החתונה, בלי לרדוף אחרי אף אחד. רק זה שינה לי את החודש.', who: 'די־ג׳יי', role: 'תל אביב' },
      { quote: 'התאריכים הפנויים שלנו מתמלאים בזוגות שבאמת מוכנים להזמין.', who: 'מקום אירוע', role: 'קיסריה' },
    ],
  },

  room: {
    eyebrow: 'חדר האירוע',
    title: 'כולם באותו עמוד. עד הדקה.',
    header: 'מאיה ותום · שבת 06/12 · לוח זמנים',
    rows: [
      ['15:00', 'הגעת צוות · הקמה במקום', 'מפיק'],
      ['16:30', 'התארגנות · כלה', 'סטילס + וידאו'],
      ['18:00', 'קבלת פנים', 'בר · די־ג׳יי'],
      ['19:30', 'חופה', 'כולם'],
      ['20:15', 'ריקוד ראשון', 'די־ג׳יי · וידאו'],
    ],
    crew: 'צוות',
    payments: 'תשלומים',
    held: 'המקדמות מוחזקות בבטחה',
    released: 'משתחררות לצוות אחרי האירוע',
  },
  trust: {
    title: 'בטוח יותר לכולם.',
    items: [
      { title: 'תשלומים מוגנים', body: 'המקדמה מוחזקת עד שהעבודה נמסרת.' },
      { title: 'התחייבות להחלפה', body: 'אם איש מקצוע מבטל, נמצא מחליף באותה רמה.' },
      { title: 'תשלום תוך 48 שעות', body: 'אנשי המקצוע מקבלים תשלום מיד אחרי האירוע. בלי לרדוף.' },
      { title: 'ביקורות מאומתות', body: 'רק זוגות שהזמינו כאן יכולים לכתוב ביקורת.' },
    ],
  },
  join: {
    eyebrow: 'צלמים, די־ג׳ייז, מפיקים, מקומות אירוע, מעצבי פרחים, צוותים וזוגות',
    title: 'היו הראשונים מתחת לחופה.',
    body: 'אנחנו נפתחים בתל אביב עם נבחרת של אנשי מקצוע. הצטרפו לרשימת ההמתנה ונחזור אליכם לפני ההשקה.',
    form: {
      who: 'מי אתם?',
      options: { couple: 'אנחנו מתחתנים', pro: 'אני יוצר/ת או איש/ת צוות', producer: 'אני מפיק/ה או מתכנן/ת', venue: 'יש לי מקום אירועים' },
      email: 'אימייל',
      emailPh: 'you@example.com',
      city: 'עיר',
      cityPh: 'עיר (לא חובה)',
      submit: 'הצטרפו לרשימה',
      pending: 'מצטרפים…',
    },
  },
  closing: { title: 'כל חתונה ראויה לצוות מעולה.', cta: 'הצטרפו לרשימת ההמתנה', photo: 'תמונת חתונה ברוחב מלא' },
  footer: { launching: 'עולים לאוויר בתל אביב · ובהמשך בכל העולם' },
};

export const DICTS: Record<Locale, Dict> = { en, he };

// Server-side messages for the waitlist form.
export const WAITLIST_MESSAGES: Record<Locale, { badEmail: string; badKind: string; error: string; ok: string; preview: string }> = {
  en: {
    badEmail: 'Please enter a valid email.',
    badKind: 'Please choose who you are.',
    error: 'Something went wrong. Please try again.',
    ok: "You're on the list. We'll be in touch before the Tel Aviv launch.",
    preview: "You're on the list. (Preview mode: not saved yet.)",
  },
  he: {
    badEmail: 'נא להזין כתובת אימייל תקינה.',
    badKind: 'נא לבחור מי אתם.',
    error: 'משהו השתבש. נסו שוב בבקשה.',
    ok: 'נרשמתם לרשימה. ניצור קשר לפני ההשקה בתל אביב.',
    preview: 'נרשמתם לרשימה. (מצב תצוגה: עוד לא נשמר.)',
  },
};

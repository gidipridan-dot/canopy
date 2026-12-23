// All landing-page words, in English and Hebrew. One place to edit copy.
// Sentence-style briefs: `parts` alternate fact / connecting word / fact…; connecting words show in grey.

export type Locale = 'en' | 'he';
export const LOCALES: Locale[] = ['en', 'he'];
export const dirOf = (l: Locale) => (l === 'he' ? 'rtl' : 'ltr');
export const homeOf = (l: Locale) => (l === 'he' ? '/he' : '/');

export type Brief = { who: string; meta?: string; initials: string; tint: string; ink: string; parts: string[] };
// A pro side's tab: what that kind of pro gets, and a glimpse of their screen in the app.
// A row's `hot` marks the one that needs them now.
export type SideRow = { a: string; b: string; tag: string; hot?: boolean };
export type SideTab = { label: string; title: string; points: string[]; screen: { title: string; caption: string; rows: SideRow[] } };

const en = {
  meta: {
    title: 'Canopy — couples, venues and creatives under one canopy',
    description: 'One place to find, book and run the whole crew of a wedding. Launching in Tel Aviv.',
  },
  nav: { how: 'How it works', pros: 'For pros', join: 'Join the waitlist', joinShort: 'Join', other: 'עברית', otherLabel: 'הצג את האתר בעברית' },
  // The two front doors of the site, like Airbnb's "find a stay" and "become a host".
  audience: { label: 'Choose your side of Canopy', couples: 'Getting married', pros: 'For pros' },
  hero: {
    title: 'Your whole wedding team, under one canopy.',
    before: 'Find the',
    after: 'perfect for you',
    roles: ['Wedding Photographer', 'DJ', 'Venue', 'Event Producer', 'Florist', 'Videographer', 'Bar Team'],
    arrow: 'Join the waitlist',
    photo: 'Wedding photo',
  },
  // Couples' hero: pros who are free, written as sentences.
  heroCards: [
    { who: 'Lior K.', meta: 'Photographer', initials: 'LK', tint: '#F5E3B8', ink: '#5C4510', parts: ['Free', 'on', '18/10', 'from', '₪6,500.'] },
    { who: 'Port Loft', meta: 'Venue', initials: 'PL', tint: '#D7E3D2', ink: '#2F4A28', parts: ['Saturday 14/09', 'is still', 'open.'] },
    { who: 'Noa B.', meta: 'DJ', initials: 'NB', tint: '#E3DBF5', ink: '#45366E', parts: ['Worked with Lior', 'at', '6 weddings.'] },
    { who: 'Dana S.', meta: 'Florist', initials: 'DS', tint: '#F2C9C4', ink: '#6A2A22', parts: ['Free', 'on', '02/11', 'in', 'Caesarea.'] },
    { who: 'Yoni A.', meta: 'Videographer', initials: 'YA', tint: '#F4D9C6', ink: '#6B3F22', parts: ['24 verified credits', 'on', 'Canopy.'] },
  ] as Brief[],
  // Pros' hero: jobs posted by couples, producers and venues.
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
      {
        label: 'Creatives', title: 'Your stage, and your next job.', points: ['A portfolio made for weddings', 'Briefs from couples and producers', 'Paid within 48 hours of the event'],
        screen: { title: 'Your week', caption: 'What a photographer, DJ or florist sees in Canopy', rows: [
          { a: 'New brief · Jaffa', b: 'DJ for a garden wedding · 18/10', tag: 'You are free', hot: true },
          { a: 'Quote sent · Maya & Tom', b: 'Photography, 8 hours · 06/12', tag: 'Waiting' },
          { a: 'Payout · Dana & Shai', b: 'Released after the wedding on 02/11', tag: '₪6,600' },
        ] },
      },
      {
        label: 'Producers', title: 'Your back office, finally.', points: ['Build a crew in minutes', 'Live run sheets and call times', 'Pay the whole crew in one tap'],
        screen: { title: 'Crew for Saturday 06/12', caption: 'What a producer or planner sees in Canopy', rows: [
          { a: 'Photo + film', b: 'Lior K. and Yoni A.', tag: 'Confirmed' },
          { a: 'DJ', b: 'Noa B.', tag: 'Confirmed' },
          { a: 'Bar', b: '2 offers to compare', tag: 'Choose', hot: true },
          { a: 'Crew payouts', b: '8 people, one tap', tag: 'Ready' },
        ] },
      },
      {
        label: 'Venues', title: 'Fill your open dates.', points: ['Couples who match your venue', 'A calendar that sells open dates', 'Manage your preferred vendors'],
        screen: { title: 'Open dates', caption: 'What a venue sees in Canopy', rows: [
          { a: 'Saturday 14/09', b: '3 couples asked about this date', tag: '3 requests', hot: true },
          { a: 'Friday 03/10', b: 'Shown to couples looking for October', tag: 'Open' },
          { a: 'Preferred vendors', b: 'Pros you recommend to your couples', tag: '12' },
        ] },
      },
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
      {
        slug: 'milly-vishnia',
        name: 'Milly Vishnia',
        role: 'Jewelry artist',
        quote: 'Small handmade sculptures where the hardness of metal meets the softness of the body.',
        body: 'Milly sculpts rings and earrings by hand, shaped like hands, lips, ears and hearts. Little sculptures to wear on the day, and to keep long after it.',
        instagram: 'millyvishnia_jewelry',
        photo: 'Two hand-shaped silver rings by Milly Vishnia',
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
  available: {
    eyebrow: 'Live availability',
    title: 'Pick your date. See who is free.',
    body: 'No more messaging dozens of pros on Instagram just to ask if your date is open. Enter the date and your budget, and Canopy shows exactly who is available.',
    points: ['Calendars kept up to date by the pros themselves', 'Only pros who fit your budget', 'Ask for a quote and book in the same place'],
    dateLabel: 'Your date',
    dates: ['18/10', '25/10', '02/11'],
    budgetLabel: 'Budget per pro',
    budgets: ['Any', 'Up to ₪8,000', 'Up to ₪5,000'],
    caps: [0, 8000, 5000],
    free: 'Free',
    booked: 'Booked',
    summary: 'free on',
    pros: [
      { name: 'Lior K.', role: 'Photographer', price: 9500, busy: [1] },
      { name: 'Noa B.', role: 'DJ', price: 6000, busy: [2] },
      { name: 'Dana S.', role: 'Florist', price: 4500, busy: [0] },
      { name: 'Yoni A.', role: 'Videographer', price: 8000, busy: [0, 2] },
      { name: 'Maya R.', role: 'Makeup artist', price: 2200, busy: [1] },
      { name: 'Ido M.', role: 'Bar', price: 7000, busy: [] as number[] },
    ],
  },
  toolkit: {
    eyebrow: 'Features',
    title: 'A do-it-all app for the whole wedding.',
    titlePros: 'Your wedding business, in one app.',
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
    title: 'Booked safely.',
    items: [
      { title: 'Protected payments', body: 'Deposits are held by the payment provider until the work is delivered.' },
      { title: 'Replacement guarantee', body: 'If a booked pro cancels, we find one of the same level.' },
      { title: 'Verified reviews', body: 'Only couples who booked here can leave a review.' },
      { title: 'Talk before you pay', body: 'Chat with pros in the app. Contact details open once you book.' },
    ],
  },
  join: {
    eyebrow: 'For couples',
    title: 'Be first under the canopy.',
    body: 'We are opening in Tel Aviv with a curated roster of pros. Join the waitlist and we will reach out before launch.',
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
  // The pros side of the site (/pros): its own promise, its own steps and its own waitlist.
  pro: {
    meta: {
      title: 'Canopy for pros — get booked for the dates you are free',
      description: 'Briefs from couples and producers that fit your calendar, one room to run the event, and payment within 48 hours. Launching in Tel Aviv.',
    },
    hero: {
      title: 'Get booked for the dates you are free.',
      before: 'Get work as a',
      roles: ['Wedding Photographer', 'DJ', 'Florist', 'Videographer', 'Bar Team', 'Makeup Artist', 'Chef'],
      after: 'on Canopy',
      cta: 'Join as a pro',
    },
    sides: { eyebrow: 'One home for every pro', title: 'Built for the people who make the day.' },
    steps: [
      { n: '01', title: 'Show your work', body: 'A profile made for weddings: your work, your prices and the crews you work with.' },
      { n: '02', title: 'Mark your free dates', body: 'Couples see you when you are free. No more answering “is the date open?” in your DMs.' },
      { n: '03', title: 'Get booked, get paid', body: 'The deposit is held safely, and your payment arrives within 48 hours of the event.' },
    ],
    room: { eyebrow: 'For producers and crews', title: 'Run the whole event from one room.' },
    trust: {
      title: 'Fair to pros.',
      items: [
        { title: 'One flat membership', body: 'A fixed monthly fee. Booking other pros through Canopy costs nothing extra.' },
        { title: 'Paid in 48 hours', body: 'Deposits are held by the payment provider and released to you right after the event.' },
        { title: 'A name you earned', body: 'Credits, reviews and “worked together” counts come only from real work done on Canopy.' },
        { title: 'Fair ranking', body: 'Paid promotion is always labelled Sponsored and never changes the regular ranking.' },
      ],
    },
    join: {
      eyebrow: 'Photographers, DJs, producers, venues, florists and crew',
      title: 'Join the first crew.',
      body: 'We are opening in Tel Aviv with a curated roster of pros. Join the waitlist and we will reach out before launch.',
      submit: 'Join as a pro',
    },
  },
  footer: { launching: 'Launching in Tel Aviv · Coming worldwide' },
};

export type Dict = typeof en;

const he: Dict = {
  meta: {
    title: 'Canopy — זוגות, מקומות אירוע ויוצרים תחת חופה אחת',
    description: 'מקום אחד למצוא, להזמין ולנהל את כל הצוות של החתונה. עולים לאוויר בתל אביב.',
  },
  nav: { how: 'איך זה עובד', pros: 'לספקים', join: 'הצטרפו לרשימת ההמתנה', joinShort: 'הצטרפו', other: 'English', otherLabel: 'View the site in English' },
  audience: { label: 'בחרו את הצד שלכם ב-Canopy', couples: 'מתחתנים', pros: 'לספקים' },
  hero: {
    title: 'כל הצוות של החתונה שלכם, תחת חופה אחת.',
    before: 'כאן תמצאו',
    after: 'מושלם עבורכם',
    roles: ['צלם חתונות', 'די־ג׳יי', 'מקום לאירוע', 'מפיק אירועים', 'מעצב פרחים', 'צלם וידאו', 'צוות בר'],
    arrow: 'הצטרפו לרשימת ההמתנה',
    photo: 'תמונה מחתונה',
  },
  heroCards: [
    { who: 'ליאור כ.', meta: 'צלם', initials: 'לכ', tint: '#F5E3B8', ink: '#5C4510', parts: ['פנוי', 'ב־', '18/10', 'החל מ־', '₪6,500.'] },
    { who: 'פורט לופט', meta: 'מקום אירוע', initials: 'פל', tint: '#D7E3D2', ink: '#2F4A28', parts: ['שבת 14/09', 'עדיין', 'פנויה.'] },
    { who: 'נועה ב.', meta: 'די־ג׳יי', initials: 'נב', tint: '#E3DBF5', ink: '#45366E', parts: ['עבדה עם ליאור', 'ב־', '6 חתונות.'] },
    { who: 'דנה ש.', meta: 'מעצבת פרחים', initials: 'דש', tint: '#F2C9C4', ink: '#6A2A22', parts: ['פנויה', 'ב־', '02/11', 'ב', 'קיסריה.'] },
    { who: 'יוני א.', meta: 'צלם וידאו', initials: 'יא', tint: '#F4D9C6', ink: '#6B3F22', parts: ['24 קרדיטים מאומתים', 'ב־', 'Canopy.'] },
  ],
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
      {
        label: 'יוצרים', title: 'הבמה שלכם, והעבודה הבאה.', points: ['תיק עבודות שנבנה לחתונות', 'בריפים מזוגות וממפיקים', 'תשלום תוך 48 שעות מהאירוע'],
        screen: { title: 'השבוע שלכם', caption: 'מה צלם, די־ג׳יי או מעצבת פרחים רואים ב-Canopy', rows: [
          { a: 'בריף חדש · יפו', b: 'די־ג׳יי לחתונה בגינה · 18/10', tag: 'אתם פנויים', hot: true },
          { a: 'הצעה נשלחה · מאיה ותום', b: 'צילום, 8 שעות · 06/12', tag: 'ממתין' },
          { a: 'תשלום · דנה ושי', b: 'שוחרר אחרי החתונה ב־02/11', tag: '₪6,600' },
        ] },
      },
      {
        label: 'מפיקים', title: 'סוף סוף, משרד אחורי אמיתי.', points: ['בונים צוות בכמה דקות', 'לוח זמנים חי ושעות הגעה', 'משלמים לכל הצוות בלחיצה אחת'],
        screen: { title: 'צוות לשבת 06/12', caption: 'מה מפיק או מתכננת אירועים רואים ב-Canopy', rows: [
          { a: 'סטילס + וידאו', b: 'ליאור כ. ויוני א.', tag: 'אישרו' },
          { a: 'די־ג׳יי', b: 'נועה ב.', tag: 'אישרה' },
          { a: 'בר', b: '2 הצעות להשוואה', tag: 'לבחור', hot: true },
          { a: 'תשלומים לצוות', b: '8 אנשים, לחיצה אחת', tag: 'מוכן' },
        ] },
      },
      {
        label: 'מקומות אירוע', title: 'ממלאים את התאריכים הפנויים.', points: ['זוגות שמתאימים למקום שלכם', 'יומן שמוכר תאריכים פנויים', 'ניהול ספקים מועדפים'],
        screen: { title: 'תאריכים פנויים', caption: 'מה מקום אירוע רואה ב-Canopy', rows: [
          { a: 'שבת 14/09', b: '3 זוגות שאלו על התאריך', tag: '3 פניות', hot: true },
          { a: 'שישי 03/10', b: 'מוצג לזוגות שמחפשים באוקטובר', tag: 'פנוי' },
          { a: 'ספקים מועדפים', b: 'אנשי מקצוע שאתם ממליצים עליהם', tag: '12' },
        ] },
      },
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
      {
        slug: 'milly-vishnia',
        name: 'מילי וישניה',
        role: 'אמנית תכשיטים',
        quote: 'פסלים קטנים בעבודת יד, שמפגישים בין קשיחות המתכת לרכות של הגוף.',
        body: 'מילי מפסלת בעבודת יד טבעות ועגילים בצורת ידיים, שפתיים, אוזניים ולבבות. פסלים קטנים לענוד ביום עצמו, ולשמור עוד הרבה אחריו.',
        instagram: 'millyvishnia_jewelry',
        photo: 'שתי טבעות כסף בצורת יד של מילי וישניה',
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
  available: {
    eyebrow: 'זמינות בזמן אמת',
    title: 'בוחרים תאריך. רואים מי פנוי.',
    body: 'בלי לשלוח עשרות הודעות לספקים באינסטגרם רק כדי לשאול אם התאריך פנוי. מזינים תאריך ותקציב, ו-Canopy מראה בדיוק מי זמין.',
    points: ['יומנים שאנשי המקצוע מעדכנים בעצמם', 'רק מי שמתאים לתקציב שלכם', 'מבקשים הצעת מחיר ומזמינים באותו מקום'],
    dateLabel: 'התאריך שלכם',
    dates: ['18/10', '25/10', '02/11'],
    budgetLabel: 'תקציב לאיש מקצוע',
    budgets: ['הכל', 'עד ₪8,000', 'עד ₪5,000'],
    caps: [0, 8000, 5000],
    free: 'פנוי',
    booked: 'תפוס',
    summary: 'פנויים ב־',
    pros: [
      { name: 'ליאור כ.', role: 'צלם', price: 9500, busy: [1] },
      { name: 'נועה ב.', role: 'די־ג׳יי', price: 6000, busy: [2] },
      { name: 'דנה ש.', role: 'מעצבת פרחים', price: 4500, busy: [0] },
      { name: 'יוני א.', role: 'צלם וידאו', price: 8000, busy: [0, 2] },
      { name: 'מאיה ר.', role: 'מאפרת', price: 2200, busy: [1] },
      { name: 'עידו מ.', role: 'בר', price: 7000, busy: [] },
    ],
  },
  toolkit: {
    eyebrow: 'מה יש בפנים',
    title: 'אפליקציה אחת שעושה את כל החתונה.',
    titlePros: 'כל העסק שלך, באפליקציה אחת.',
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
    title: 'מזמינים בראש שקט.',
    items: [
      { title: 'תשלומים מוגנים', body: 'המקדמה מוחזקת אצל חברת התשלומים עד שהעבודה נמסרת.' },
      { title: 'התחייבות להחלפה', body: 'אם ספק שהזמנתם מבטל, נמצא מחליף באותה רמה.' },
      { title: 'ביקורות מאומתות', body: 'רק זוגות שהזמינו כאן יכולים לכתוב ביקורת.' },
      { title: 'מדברים לפני שמשלמים', body: 'משוחחים עם הספקים באפליקציה. פרטי הקשר נפתחים אחרי ההזמנה.' },
    ],
  },
  join: {
    eyebrow: 'לזוגות',
    title: 'היו הראשונים מתחת לחופה.',
    body: 'אנחנו נפתחים בתל אביב עם נבחרת של ספקים. הצטרפו לרשימת ההמתנה ונחזור אליכם לפני ההשקה.',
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
  pro: {
    meta: {
      title: 'Canopy לספקים — עבודות בתאריכים שבהם אתם פנויים',
      description: 'בריפים מזוגות וממפיקים לפי היומן שלכם, חדר אחד לניהול האירוע, ותשלום תוך 48 שעות. עולים לאוויר בתל אביב.',
    },
    hero: {
      title: 'עבודות בדיוק בתאריכים שבהם אתם פנויים.',
      before: 'קבלו עבודות בתור',
      roles: ['צלם חתונות', 'די־ג׳יי', 'מעצב פרחים', 'צלם וידאו', 'צוות בר', 'מאפרת', 'שף'],
      after: 'ב-Canopy',
      cta: 'הצטרפו כספקים',
    },
    sides: { eyebrow: 'בית אחד לכל ספק', title: 'בנוי לאנשים שעושים את היום.' },
    steps: [
      { n: '01', title: 'מציגים את העבודה', body: 'פרופיל שנבנה לחתונות: העבודות, המחירים והצוותים שאתם עובדים איתם.' },
      { n: '02', title: 'מסמנים תאריכים פנויים', body: 'זוגות רואים אתכם כשאתם פנויים. בלי לענות שוב ושוב ״התאריך פנוי?״ בהודעות.' },
      { n: '03', title: 'מוזמנים ומקבלים תשלום', body: 'המקדמה מוחזקת בבטחה, והתשלום מגיע אליכם תוך 48 שעות מהאירוע.' },
    ],
    room: { eyebrow: 'למפיקים ולצוותים', title: 'מנהלים את כל האירוע מחדר אחד.' },
    trust: {
      title: 'הוגן לספקים.',
      items: [
        { title: 'מנוי חודשי קבוע', body: 'סכום קבוע בחודש. הזמנה של ספקים אחרים דרך Canopy לא עולה תוספת.' },
        { title: 'תשלום תוך 48 שעות', body: 'המקדמות מוחזקות אצל חברת התשלומים ומשתחררות אליכם מיד אחרי האירוע.' },
        { title: 'שם שהרווחתם', body: 'קרדיטים, ביקורות ו״עבדנו יחד״ נספרים רק מעבודה אמיתית שנעשתה ב-Canopy.' },
        { title: 'דירוג הוגן', body: 'קידום בתשלום תמיד מסומן ״ממומן״ ולא משנה את הדירוג הרגיל.' },
      ],
    },
    join: {
      eyebrow: 'צלמים, די־ג׳ייז, מפיקים, מקומות אירוע, מעצבי פרחים וצוותים',
      title: 'הצטרפו לצוות הראשון.',
      body: 'אנחנו נפתחים בתל אביב עם נבחרת של ספקים. הצטרפו לרשימת ההמתנה ונחזור אליכם לפני ההשקה.',
      submit: 'הצטרפו כספקים',
    },
  },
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

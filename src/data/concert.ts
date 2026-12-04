// Concert works: chamber, orchestral, jazz and percussion pieces. Each entry
// gets a row on concert.html (with the page where its music starts) and its own
// page at concert-<slug>.html (recordings and every score page we have).
// When adding a piece, also add its page to public/sitemap.xml.
//
// Score images live in public/images/concert/: <slug>-sm-N.jpg (700px wide,
// shown on the page), <slug>-p-N.jpg (1500px, opens when clicked) and
// <slug>-share.jpg (the musicStarts page on a 1200x630 card, the link preview).

export interface ScorePage {
  src: string; // 700px-wide image shown on the page
  full: string; // 1500px-wide image that opens on click
  width: number; // size of src, so the page doesn't jump while it loads
  height: number;
  alt: string;
}

export interface Recording {
  // youtube: a youtube.com/watch?v= link. soundcloud: the track's URL.
  // spotify: an open.spotify.com/track/ link. file: an MP3 in public/audio/.
  kind: 'youtube' | 'soundcloud' | 'spotify' | 'file';
  src: string;
  label?: string; // e.g. "Live premiere, Seattle, 2024"
}

export interface ConcertWork {
  slug: string;
  title: string;
  zh?: string; // Chinese title
  year?: string;
  instrumentation: string; // e.g. "for string quartet"
  dedication?: string; // e.g. "To Steve Reich"
  duration?: string; // e.g. "8 min"
  premiere?: string; // performers, venue, date
  note?: string; // two or three sentences about the piece
  recordings?: Recording[];
  scorePages: ScorePage[]; // the first pages of the score, all shown on the piece page
  musicStarts?: number; // page where the music starts (after any cover and notes pages): shown on concert.html and in link previews. Default 1.
  scorePdf?: string; // optional perusal score, e.g. scores/<slug>.pdf
  color: string; // tint for the piece's row and link preview
  links?: { label: string; href: string }[];
}

export const concertUrl = (work: ConcertWork) => `concert-${work.slug}.html`;
export const shareImage = (work: ConcertWork) => `images/concert/${work.slug}-share.jpg`;
export const firstMusicPage = (work: ConcertWork) => work.scorePages[(work.musicStarts ?? 1) - 1];

// Score pages 1..count for a piece, rendered from its PDF (see the note above).
const pages = (slug: string, title: string, count: number, landscape = false): ScorePage[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `images/concert/${slug}-sm-${i + 1}.jpg`,
    full: `images/concert/${slug}-p-${i + 1}.jpg`,
    width: 700,
    height: landscape ? 541 : 906,
    alt: `${title} by Yusi Liu, score page ${i + 1}`,
  }));

export const concertWorks: ConcertWork[] = [
  {
    slug: "echoes-of-improvisation",
    title: "Echoes of Improvisation",
    year: "2024",
    instrumentation: "for string quartet",
    note: "A rhythmically driving string quartet that leaves room for spontaneity and individual expression. Inspired by the freedom of jazz, the piece invites the violin and viola players to improvise and bring their own musical voices into the performance. It blends the structure of classical chamber music with the playful energy of improvisation.",
    recordings: [{ kind: "youtube", src: "https://youtu.be/-5KGSN9z69c" }],
    scorePages: pages("echoes-of-improvisation", "Echoes of Improvisation", 5),
    musicStarts: 3,
    color: "#E7EAF4",
  },
  {
    slug: "kandinsky-composition-viii",
    title: "Kandinsky Composition VIII",
    year: "2020",
    instrumentation: "for strings, trombone, tuba, tubular bells and bass drum",
    note: "Scored to picture, after Wassily Kandinsky's painting Composition VIII: sustained strings drawn out to extreme sul ponticello and circular bowing in the low cello, over trombone, tuba, tubular bells and bass drum.",
    scorePages: pages("kandinsky-composition-viii", "Kandinsky Composition VIII", 3),
    color: "#EDE9BD",
  },
  {
    slug: "progression",
    title: "Progression",
    year: "2018",
    instrumentation: "for piano, acoustic bass and drum set",
    dedication: "To Steve Reich",
    note: "A trio in tribute to Steve Reich, built on a repeating piano pattern over acoustic bass and drum set.",
    scorePages: pages("progression", "Progression", 3, true),
    color: "#CDD5C6",
  },
  {
    slug: "string-orchestra",
    title: "String Orchestra",
    year: "2020",
    instrumentation: "for harp and string orchestra",
    note: "A piece in 12/8 for harp and strings: solo violin lines over flowing viola figures and pizzicato bass.",
    scorePages: pages("string-orchestra", "String Orchestra", 3),
    color: "#E8D4C6",
  },
  {
    slug: "rhythm-study",
    title: "Rhythm Study",
    instrumentation: "for three percussionists",
    note: "Interlocking rhythms for three players on claves, triangle, castanets, rice bowls, pots, almglocken, bongo, congas, wood blocks, agogo bells, brake drum and bass drum.",
    scorePages: pages("rhythm-study", "Rhythm Study", 4),
    musicStarts: 3,
    color: "#EDE9BD",
  },
];

// Newest first; pieces without a year go last, in the order above.
export const concertByYear = () =>
  [...concertWorks].sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));

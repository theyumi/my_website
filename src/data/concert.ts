// Concert works: chamber, orchestral, jazz and vocal pieces. Each entry gets
// a page at concert-<slug>.html and a row on concert.html, newest first.
// "Concert" appears in the menu once this list has at least one piece.
// When adding a piece, also add its page to public/sitemap.xml.

export interface ScorePage {
  src: string; // image of one score page, e.g. images/<slug>-score-1.jpg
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
  year: string;
  instrumentation: string; // e.g. "for string quartet"
  duration?: string; // e.g. "8 min"
  premiere?: string; // performers, venue, date
  note?: string; // two or three sentences about the piece
  recordings?: Recording[];
  scorePages?: ScorePage[]; // the first few pages of the score
  scorePdf?: string; // optional perusal score, e.g. scores/<slug>.pdf
  color?: string; // background tint for the page, like the film projects
  links?: { label: string; href: string }[];
}

export const concertUrl = (work: ConcertWork) => `concert-${work.slug}.html`;

export const concertWorks: ConcertWork[] = [
  { slug: "template-test", title: "Template Test", zh: "测试", year: "2024", instrumentation: "for string quartet", duration: "8 min", premiere: "Test premiere, Seattle, 2024", note: "Temporary example to check the page layout.", recordings: [{ kind: "youtube", src: "https://www.youtube.com/watch?v=kcWMArtsX8I", label: "YouTube player test" }, { kind: "spotify", src: "https://open.spotify.com/track/7Fdm8rviuOuQXQCCCUBpBx", label: "Spotify player test" }], scorePages: [{ src: "images/paeonia-still-2.jpg", alt: "test 1" }, { src: "images/life-with-cats-still-2.jpg", alt: "test 2" }, { src: "images/paeonia-still-4.jpg", alt: "test 3" }] },
];

// Newest first; pieces from the same year keep their order above.
export const concertByYear = () =>
  [...concertWorks].sort((a, b) => Number(b.year) - Number(a.year));

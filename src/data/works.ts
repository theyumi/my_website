// Every work that has its own page (work-<slug>.html). The works list, the
// front-page cards and the work pages are all built from this list. Its order
// is the order on the works page and of the "Next score" links.

export type Kind = 'film' | 'animation' | 'documentary' | 'games';

export interface Image {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  video?: string; // looping silent clip to play in place of the image (src is its first frame)
}

export interface Work {
  slug: string; // page address: work-<slug>.html
  title: string;
  zh?: string; // Chinese title, shown small after the title
  kind: Kind; // works-page filter and breadcrumb
  format: string; // e.g. "Short film"
  year: string;
  details: string; // "Details" fact; also the front-page caption when there are no wins
  by: string; // "Made by" fact, e.g. "Dir. Peiqi Peng"
  role?: string; // "Yusi's role" fact; "Composer" when left out
  color: string; // background of the poster card
  poster?: Image; // without one, the typeset title card shows
  fit?: boolean; // stretch the text column to the poster's height
  description: string; // search and social-preview description of the work page
  synopsis: string;
  highlight?: string; // larger line under the synopsis
  note?: string; // small print under the synopsis
  links: { label: string; href: string }[]; // buttons; the first one is filled
  still?: Image; // wide image under the intro
  stills?: Image[]; // gallery of stills
  stillsRatio?: string; // shape of the stills tiles, e.g. "2.21" for widescreen; 16/9 when left out
  tracks?: Track[]; // cues that play on the page, under "Listen"
  clip?: Clip; // short video with sound, under "Watch & listen"
  ogImage?: string; // social-preview image; defaults to the still, then the poster
  sameAs?: string[]; // structured-data links; defaults to the button links
  showLaurels?: boolean; // false hides the laurels section on the work page
}

// A short video with sound (e.g. a reel cut to the score), under "Watch & listen". Video goes in public/video/, the poster in public/images/.
export interface Clip {
  src: string; // mp4
  poster: string; // frame shown before it plays
  width: number;
  height: number;
}

// A cue from the score, played on the work page. Files go in public/audio/.
export interface Track {
  title: string;
  src: string; // e.g. audio/our-home-1v1.m4a
  length: string; // e.g. "1:00", shown before the file loads
  about: string; // a line about the cue
  excerpt?: string; // which part of the cue this is, e.g. "0:33–1:30"
}

export const kindLabels: Record<Kind, string> = {
  film: 'Film',
  animation: 'Animation',
  documentary: 'Documentary',
  games: 'Games',
};

export const workUrl = (work: Work) => `work-${work.slug}.html`;

export function getWork(slug: string): Work {
  const work = works.find((w) => w.slug === slug);
  if (!work) throw new Error(`No work with slug "${slug}" in works.ts`);
  return work;
}

// schema.org type for structured data.
export function schemaType(work: Work) {
  if (work.kind === 'games') return 'VideoGame';
  return work.format.includes('series') ? 'TVSeries' : 'Movie';
}

export const works: Work[] = [
  {
    slug: "our-home",
    title: "Our Home",
    zh: "小鸽子的家",
    kind: "film",
    format: "Feature film",
    year: "2025",
    details: "Drama · 95 min",
    by: "Dir. Wu Jia (吴佳)",
    color: "#CDD5C6",
    poster: { src: "images/our-home-poster.jpg", width: 1280, height: 1920, alt: "Our Home (小鸽子的家) poster with festival laurels, feature film directed by Wujia and scored by composer Yusi Liu" },
    fit: true,
    description: "Our Home (2025), feature film, Dir. Wu Jia (吴佳). Original music by composer Yusi Liu. Winner: Best New Director, Palermo Independent International Film Festival, Italy.",
    synopsis: "Chaozhou, the late 1990s. Teased for his ordinary pigeon by friends who race homing pigeons, schoolboy Wu Kai sees his chance to win their respect when the champion racer Chinese Pride flies into his world. But once he understands the spirit of a racing pigeon, he makes the painful choice to set it free. Moved by his kindness, its owner, old Uncle Jun, gives him one of Chinese Pride’s chicks, and Wu Kai learns that letting something go can be how you find home.",
    note: "Spoken in the Chaoshan dialect and released in cinemas across China on 22 August 2025 after an international festival run.",
    links: [
      { label: "Watch the trailer", href: "https://www.youtube.com/watch?v=kcWMArtsX8I" },
      { label: "Listen on Spotify", href: "https://open.spotify.com/album/4a1eLD1fYdayogR5Xv65MR" },
    ],
    stills: [
      { src: "images/our-home-still-1.jpg", alt: "Our Home still: Wu Kai’s family eating dinner together at home" },
      { src: "images/our-home-still-2.jpg", alt: "Our Home still: two boys sitting on a doorstep, one holding a pigeon" },
      { src: "images/our-home-still-3.jpg", alt: "Our Home still: two boys painting at a low wooden table outside their home" },
      { src: "images/our-home-still-4.jpg", alt: "Our Home still: two boys walking down a country road carrying a pigeon box" },
    ],
    tracks: [
      { title: "1v1", src: "audio/our-home-1v1.m4a", length: "1:00", excerpt: "First minute", about: "Drums and excitement: the moment the kids square up to fight." },
      { title: "Conversation on the Boat", src: "audio/our-home-conversation-on-the-boat.m4a", length: "1:05", about: "A poetic scene on the water, carried by emotional strings." },
      { title: "Training Pigeons", src: "audio/our-home-training-pigeons.m4a", length: "0:57", excerpt: "0:33–1:30", about: "Full orchestra, playful and joyful, with all the wonder of childhood." },
    ],
    ogImage: "https://static.wixstatic.com/media/da8026_3cee0df9df4846d0b83b91774503141f~mv2.jpg",
    sameAs: ["https://www.youtube.com/watch?v=kcWMArtsX8I", "https://weibo.com/tv/show/1034:5192249059770503"],
    showLaurels: false,
  },
  {
    slug: "a-roadside-banquet",
    title: "A Roadside Banquet",
    zh: "鸡毛掸子",
    kind: "film",
    format: "Short film",
    year: "2022",
    details: "Fantasy drama · AFI",
    by: "Dir. Peiqi Peng",
    color: "#E8D4C6",
    poster: { src: "https://static.wixstatic.com/media/da8026_727e4dd5ee8e4e32aec3bb5e37c607ed~mv2.jpg", alt: "A Roadside Banquet poster, short film scored by composer Yusi Liu" },
    description: "A Roadside Banquet (2022), short film, Dir. Peiqi Peng. Original music by composer Yusi Liu. Winner: Best Student Film, Durban International Film Festival 2023.",
    synopsis: "China, 2016, just after the one-child policy ends. At her baby brother's first birthday party, eleven-year-old Mai finds out her parents never wanted a daughter, and starts turning into a feather duster.",
    highlight: "Played a dozen Oscar-qualifying festivals, aired on KCET/PBS and screened in the American Pavilion showcase at Cannes 2024.",
    links: [
      { label: "Watch on AFI", href: "https://watch.afi.com/movie/a-roadside-banquet" },
      { label: "Listen on Spotify", href: "https://open.spotify.com/track/1fHB0Mxx2WR747It7hcTNS" },
    ],
    stills: [
      { src: "images/a-roadside-banquet-still-1.jpg", alt: "A Roadside Banquet still: children watch the family's roadside birthday banquet from across the road" },
      { src: "images/a-roadside-banquet-still-2.jpg", alt: "A Roadside Banquet still: Mai stands by a feather duster at home while the adults eat" },
      { src: "images/a-roadside-banquet-still-3.jpg", alt: "A Roadside Banquet behind the scenes: the cast and crew around the camera before a take" },
      { src: "images/a-roadside-banquet-still-4.jpg", alt: "A Roadside Banquet still: the family gathers round the baby brother at his first-birthday table" },
    ],
    tracks: [
      { title: "Feathered Girl", src: "audio/a-roadside-banquet-feathered-girl.m4a", length: "0:54", about: "Tension seen through a child’s eyes: the moment Mai discovers she is turning into a feather duster." },
      { title: "Picking the Future", src: "audio/a-roadside-banquet-picking-the-future.m4a", length: "1:00", excerpt: "From 0:30", about: "The picture slows to slow motion as Mai makes peace and lets go, in a warm and hopeful atmosphere." },
    ],
  },
  {
    slug: "under-the-thicket",
    title: "Under the Thicket",
    kind: "animation",
    format: "Animated short",
    year: "2024",
    details: "Fantasy · 5 min",
    by: "Dir. Caleb Worcester",
    color: "#EDE9BD",
    poster: { src: "images/under-the-thicket-poster.jpg", width: 1280, height: 1600, alt: "Under the Thicket poster with festival laurels, including Best Animated Short at the Las Cruces International Film Festival, animated short scored by composer Yusi Liu" },
    description: "Under the Thicket (2024), animated short, Dir. Caleb Worcester. Original music by composer Yusi Liu. Winner: Best Animated Short, Las Cruces International Film Festival.",
    synopsis: "A ghost walks through an autumn forest with a mysterious cat for a guide, looking for the truth about who he used to be.",
    highlight: "The closing theme was recorded by the Czech National Symphony Orchestra. Collider named the film among the best animated shorts of the last five years.",
    links: [
      { label: "Watch the film", href: "https://www.youtube.com/watch?v=au30Dogtj-I" },
      { label: "Listen on Spotify", href: "https://open.spotify.com/album/7D6zK4tEhLwQraLgCtLdx5" },
      { label: "Director's page", href: "https://www.calebworcester.com/underthethicket" },
    ],
    stills: [
      { src: "images/under-the-thicket-still-1.jpg", alt: "Under the Thicket title card: a bird perched on a wooden sign in an autumn forest" },
      { src: "images/under-the-thicket-still-2.jpg", alt: "Under the Thicket still: the ghost walks through a sunlit autumn thicket" },
      { src: "images/under-the-thicket-still-3.jpg", alt: "Under the Thicket still: a pale moon rises over a misty hill and a lone tree" },
      { src: "images/under-the-thicket-still-elk.jpg", video: "video/under-the-thicket-elk.mp4", alt: "Under the Thicket clip: an elk grazing in a misty meadow, framed by dark leaves" },
    ],
    tracks: [
      { title: "Under the Thicket (Extended Version)", src: "audio/under-the-thicket-extended.m4a", length: "2:37", about: "A jazz piano opening of rich harmonies that keep rising and falling, half melody and half texture, painting the beauty of the Montana landscape." },
    ],
  },
  {
    slug: "flamingo-in-the-garden",
    title: "Flamingo in the Garden",
    zh: "花园里的火烈鸟",
    kind: "animation",
    format: "Animated short",
    year: "2024",
    details: "Hand-drawn · 13 min",
    by: "Dir. Xinhui Ma",
    color: "#E8D4C6",
    poster: { src: "images/flamingo-in-the-garden-poster.jpg", width: 1294, height: 2000, alt: "Flamingo in the Garden poster with festival laurels, animated short directed by Xinhui Ma and scored by composer Yusi Liu" },
    description: "Flamingo in the Garden (2024), animated short, Dir. Xinhui Ma. Original music by composer Yusi Liu. Winner: Best Animation, Toronto Women Film Festival.",
    synopsis: "A young Chinese woman recovers from a traumatic injury in a Moroccan hospital, where morphine opens onto a dream garden and a romance she isn't supposed to have.",
    highlight: "Hand-animated by a worldwide collective of more than 100 women animators.",
    links: [
      { label: "Watch the trailer", href: "https://vimeo.com/1057728659" },
    ],
    stills: [
      { src: "images/flamingo-in-the-garden-still-hospital.jpg", alt: "Flamingo in the Garden still: a nurse mops the steps of a pink Moroccan hospital" },
      { src: "images/flamingo-in-the-garden-clip.jpg", video: "video/flamingo-in-the-garden-clip.mp4", alt: "Flamingo in the Garden clip: a palace garden, rolling green hills, then a hand slipping under blue water" },
      { src: "images/flamingo-in-the-garden-still-glass.jpg", alt: "Flamingo in the Garden still: a doctor seen through a glass of water in the palace garden" },
      { src: "images/flamingo-in-the-garden-still-doors.jpg", alt: "Flamingo in the Garden still: she runs through glowing doors decorated with flamingos" },
    ],
    stillsRatio: "2.21",
  },
  {
    slug: "when-nets-become-hats",
    title: "When Nets Become Hats",
    zh: "废弃渔网大“帽”险",
    kind: "documentary",
    format: "Short documentary",
    year: "2023",
    details: "Environmental PSA · WildAid",
    by: "Dir. Hongzhao Liu",
    color: "#CDD5C6",
    poster: { src: "https://static.wixstatic.com/media/da8026_a0604117d8134bc78f9e22e6fd41114c~mv2.jpg", alt: "When Nets Become Hats poster, short documentary scored by composer Yusi Liu" },
    description: "When Nets Become Hats (2023), short documentary, Dir. Hongzhao Liu. Original music by composer Yusi Liu.",
    synopsis: "Roughly 640,000 tons of fishing gear are abandoned in the ocean each year. This film follows a Chinese initiative that hauls ghost nets out and turns them into hats.",
    links: [
      { label: "Listen on Spotify", href: "https://open.spotify.com/album/0ON7lm3svJdUhRsfxQtSwc" },
      { label: "WildAid: No Net Left Behind", href: "https://wildaid.org/wildaids-no-net-left-behind-a-docuseries-unveiling-the-fight-against-ghost-nets-in-our-oceans/" },
    ],
    tracks: [
      { title: "Fishing Season", src: "audio/when-nets-become-hats-fishing-season.m4a", length: "1:04", about: "The boat sets out and the fishermen get to work: rhythmic strings with strong accents, building to a big, dramatic ending." },
      { title: "Sorting on the Raft", src: "audio/when-nets-become-hats-sorting-on-the-raft.m4a", length: "1:05", excerpt: "0:18–1:23", about: "Minimalist and driving: the orchestra locks into a rhythm that pushes the picture forward." },
    ],
  },
  {
    slug: "life-with-cats",
    title: "Life with Cats",
    zh: "养猫的人",
    kind: "documentary",
    format: "Documentary series",
    year: "2024",
    details: "6 episodes · Bilibili Original",
    by: "Chief dir. Lu Qingyi (陆庆屹)",
    role: "Orchestrator",
    color: "#EDE9BD",
    poster: { src: "https://static.wixstatic.com/media/da8026_e4734a34bb5543ad9f7c9eae59569254~mv2.jpg", alt: "Life with Cats poster, documentary series orchestrated by Yusi Liu" },
    description: "Life with Cats (2024), documentary series, Chief dir. Lu Qingyi (陆庆屹). Orchestration by Yusi Liu.",
    synopsis: "Six true stories of people and the cats who keep them company, filmed across six provinces: a portrait of loneliness and attachment in a digital age.",
    highlight: "China's first documentary series about people and their cats. More than 110 million plays on Bilibili, where viewers rate it 9.8.",
    links: [
      { label: "Watch on Bilibili", href: "https://www.bilibili.com/bangumi/play/ss72882" },
      { label: "Watch on YouTube", href: "https://www.youtube.com/playlist?list=PLMHobDMOyDN1LTGpCuGLkjiroyYo-AvpT" },
      { label: "Douban", href: "https://movie.douban.com/subject/37147456/" },
    ],
    stills: [
      { src: "images/life-with-cats-still-1.jpg", alt: "Life with Cats still: a ginger cat on a wall watches a couple feed street cats in an old alley" },
      { src: "images/life-with-cats-still-2.jpg", alt: "Life with Cats still: a white kitten sits in a shaft of sunlight between iron gates" },
      { src: "images/life-with-cats-still-3.jpg", alt: "Life with Cats still: a tabby cat climbs down a tree trunk above a man in a blue shirt" },
      { src: "images/life-with-cats-still-4.jpg", alt: "Life with Cats still: a ginger cat asleep among green plants and pink flowers" },
    ],
  },
  {
    slug: "batsumaru",
    title: "Batsumaru",
    kind: "games",
    format: "Puzzle game",
    year: "2021",
    details: "Steam · PC",
    by: "Dev. Tyler Rae, Team Clover",
    color: "#E7EAF4",
    poster: { src: "https://static.wixstatic.com/media/da8026_fc3361fba13442ce84e7e9f226e56652~mv2.png", alt: "Batsumaru poster, puzzle game scored by composer Yusi Liu" },
    description: "Batsumaru (2021), puzzle game, Dev. Tyler Rae, Team Clover. Original music by composer Yusi Liu.",
    synopsis: "A calm, minimalist puzzler: flip every X to an O by setting off chain reactions across about 70 hand-made boards.",
    links: [
      { label: "Get it on Steam", href: "https://store.steampowered.com/app/1786780/Batsumaru/" },
      { label: "Listen on Spotify", href: "https://open.spotify.com/album/38UazjfUbPbLicdlgHo6Sc" },
    ],
    tracks: [
      { title: "Batsumaru", src: "audio/batsumaru.m4a", length: "1:07", excerpt: "1:29–2:36", about: "Music that leaves plenty of room and space, cute and minimalist like the boxes that wiggle as you solve each puzzle." },
    ],
  },
  {
    slug: "my-wiggly-friend",
    title: "My Wiggly Friend",
    zh: "我粉你",
    kind: "documentary",
    format: "Documentary series",
    year: "2021",
    details: "5 episodes · Netflix · Bilibili",
    by: "Dir. Yi Chen",
    role: "Orchestrator",
    color: "#E8D4C6",
    poster: { src: "https://static.wixstatic.com/media/da8026_972daf94e41b48febe73316102f064d5~mv2.webp", alt: "My Wiggly Friend poster, documentary series orchestrated by Yusi Liu" },
    description: "My Wiggly Friend (2021), documentary series, Dir. Yi Chen. Orchestration by Yusi Liu.",
    synopsis: "Five episodes on rice noodles: the humble bowl that feeds a country, and the cities, kitchens and homesick people behind it.",
    links: [
      { label: "Watch on Netflix", href: "https://www.netflix.com/title/81648415" },
      { label: "Watch on Bilibili", href: "https://www.bilibili.com/bangumi/media/md28234881/" },
    ],
    stills: [
      { src: "images/my-wiggly-friend-still-1.jpg", alt: "My Wiggly Friend still: rows of small bowls of rice-noodle toppings seen from above" },
      { src: "images/my-wiggly-friend-still-2.jpg", alt: "My Wiggly Friend still: fresh rice noodles hung out to dry on poles in the hills" },
      { src: "images/my-wiggly-friend-still-3.jpg", alt: "My Wiggly Friend still: a blue-and-white bowl of rice noodles on an old stone bridge at dusk" },
      { src: "images/my-wiggly-friend-still-4.jpg", alt: "My Wiggly Friend still: cinnamon bark, bay leaves and spices toasting for the broth" },
    ],
    tracks: [
      { title: "My Wiggly Friend", src: "audio/my-wiggly-friend.mp3", length: "1:59", about: "Relaxed, cheerful jazz for the simple joy of sitting down to a good bowl of noodles." },
    ],
  },
  {
    slug: "dive-into-the-blue",
    title: "Dive Into the Blue",
    zh: "蓝",
    kind: "film",
    format: "Short film",
    year: "2023",
    details: "Drama · 19 min",
    by: "Dir. Ge Gao",
    color: "#E7EAF4",
    poster: { src: "https://static.wixstatic.com/media/da8026_49bbcaf16a3c4c10969093ac4a62d429~mv2.jpg", alt: "Dive Into the Blue poster, short film scored by composer Yusi Liu" },
    description: "Dive Into the Blue (2023), short film, Dir. Ge Gao. Original music by composer Yusi Liu. Winner: Best Original Score – Short Film (Crystal Pine Award), International Sound & Film Music Festival.",
    synopsis: "After spine surgery in a country that isn't hers, a teenage girl slowly makes peace with her own body, with her mother, and with the water.",
    links: [
      { label: "Listen on Spotify", href: "https://open.spotify.com/album/4LcwN3xRi7rQ3LSMiGoRDV" },
      { label: "Learn more", href: "https://www.instagram.com/dive_into_the_blue_film" },
    ],
    stills: [
      { src: "images/dive-into-the-blue-still-1.jpg", alt: "Dive Into the Blue still: a girl plunges into a pool in a burst of bubbles, seen from underwater" },
      { src: "images/dive-into-the-blue-still-2.jpg", alt: "Dive Into the Blue still: Lan and her mother in a doctor's examination room" },
      { src: "images/dive-into-the-blue-still-3.jpg", alt: "Dive Into the Blue still: Lan's mother in the doorway of her dark bedroom as Lan sits at a lamp-lit desk" },
    ],
    stillsRatio: "1.85",
    tracks: [
      { title: "Diving into the Unknown", src: "audio/dive-into-the-blue-diving-into-the-unknown.m4a", length: "0:47", about: "Free, lush piano drifts with her as she swims beneath the blue water: the sound of the freedom she finds under the surface." },
    ],
  },
  {
    slug: "paeonia",
    title: "Paeonia",
    zh: "芍药",
    kind: "film",
    format: "Short film",
    year: "2023",
    details: "Sci-fi drama · AFI",
    by: "Dir. Pedro Buson",
    color: "#E7EAF4",
    poster: { src: "https://static.wixstatic.com/media/da8026_4a89aa7cc91349bfbafae2486aaa5823~mv2.jpg", alt: "Paeonia poster, short film scored by composer Yusi Liu" },
    description: "Paeonia (2023), short film, Dir. Pedro Buson. Original music by composer Yusi Liu. Winner: Best Sci-Fi, HollyShorts Film Festival 2024.",
    synopsis: "Alone on a desert planet, a scientist weighed down by guilt tries to engineer a peony that can live there. Then a stranger arrives, says he is the scientist's brother, and insists they never left Earth.",
    links: [
      { label: "Listen on Spotify", href: "https://open.spotify.com/track/7Fdm8rviuOuQXQCCCUBpBx" },
      { label: "Watch on AFI", href: "https://watch.afi.com/movie/paeonia" },
    ],
    stills: [
      { src: "images/paeonia-still-1.jpg", alt: "Paeonia still: an astronaut and a man walk across a vast desert flat toward a parked car" },
      { src: "images/paeonia-still-2.jpg", alt: "Paeonia still: an older man glances back beside an astronaut in a white suit, bathed in violet light" },
      { src: "images/paeonia-still-3.jpg", alt: "Paeonia still: an astronaut stands among slanted desert rocks under a violet sky" },
      { src: "images/paeonia-still-4.jpg", alt: "Paeonia still: an astronaut rests on a rocky slope against a purple sky" },
    ],
    stillsRatio: "2.35",
  },
  {
    slug: "tulpa",
    title: "Tulpa",
    kind: "film",
    format: "Short film",
    year: "2022",
    details: "Drama · 16 min",
    by: "Dir. Chun-Chieh Wang",
    color: "#CDD5C6",
    poster: { src: "https://static.wixstatic.com/media/da8026_fde9f118d2b340ea840ef81e22008b79~mv2.jpg", alt: "Tulpa poster, short film scored by composer Yusi Liu" },
    description: "Tulpa (2022), short film, Dir. Chun-Chieh Wang. Original music by composer Yusi Liu. Winner: Best Short Film, Los Angeles Film Awards.",
    synopsis: "Struggling to succeed in school while his parents fight at home, Wang conjures a friend who offers comfort and stokes desire yet also confuses the line between imagination and reality.",
    highlight: "New York premiere at the Museum of the Moving Image's First Look festival, 2023.",
    links: [
      { label: "Listen on Spotify", href: "https://open.spotify.com/album/1f7wFG1RqmxusxfzKcM7jq" },
      { label: "Watch the trailer", href: "https://www.youtube.com/watch?v=6_fmpfJgtsA" },
    ],
    stills: [
      { src: "images/tulpa-still-2.jpg", alt: "Tulpa still: close-up of a teenage boy with his eyes closed" },
      { src: "images/tulpa-still-3.jpg", alt: "Tulpa still: students in school uniforms crowd the sunlit windows of a classroom" },
      { src: "images/tulpa-still-1.jpg", alt: "Tulpa still: two teenage boys lie side by side under a mosquito net at night" },
    ],
    tracks: [
      { title: "Tulpa", src: "audio/tulpa.m4a", length: "0:50", excerpt: "1:30–2:20", about: "Atmospheric and dramatic, with driving synths that follow a lonely boy and the friend he imagines into being." },
    ],
  },
  {
    slug: "foodie-adventure",
    title: "Foodie Adventure",
    kind: "games",
    format: "Game",
    year: "2023",
    details: "Supernova Games",
    by: "Prod. Supernova Games",
    color: "#EDE9BD",
    poster: { src: "https://static.wixstatic.com/media/da8026_a25401808d4b4c67b543fe0efbf4f3b8~mv2.png", alt: "Foodie Adventure poster, game scored by composer Yusi Liu" },
    description: "Foodie Adventure (2023), game, Prod. Supernova Games. Original music by composer Yusi Liu.",
    synopsis: "A casual game from Supernova Games that sends players on a mouth-watering adventure through the world of food.",
    links: [
      { label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=DvmEz1wI5ek" },
      { label: "Supernova Games", href: "https://www.gamesupernova.com/" },
    ],
  },
];

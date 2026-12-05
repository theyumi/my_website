// Every award, nomination, selection and press mention, in the order shown on
// the awards page. Each work page shows its own; `home` picks the laurels on
// the front page and sets their order there.

export type Status = 'Winner' | 'Nominee' | 'Selection' | 'Platform' | 'Press';

export interface Laurel {
  work: string; // slug of the work in works.ts
  status: Status;
  award: string;
  festival: string;
  href?: string; // festival or press source; without one the laurel is not a link
  home?: number; // position on the front page
  score?: boolean; // an award for the music itself, featured first on the awards page
  img?: string; // the festival's own laurel, in public/images/laurels/ (ink on transparent)
}

export const laurelsFor = (slug: string) => laurels.filter((l) => l.work === slug);

export const winsFor = (slug: string) =>
  laurelsFor(slug).filter((l) => l.status === 'Winner').length;

export const laurels: Laurel[] = [
  { work: "dive-into-the-blue", status: "Winner", award: "Best Original Score – Short Film", festival: "Crystal Pine Award, International Sound & Film Music Festival", href: "https://www.instagram.com/p/DOSY_1uDIh1/", score: true },
  { work: "our-home", status: "Winner", award: "Best New Director", festival: "Palermo Independent International Film Festival, Italy", href: "http://iguangming.sznews.com/content/2025-08/07/content_31655635.htm", home: 3, img: "our-home-palermo.png" },
  { work: "our-home", status: "Winner", award: "Best Asian Director", festival: "Moscow Asian Film Festival", href: "http://iguangming.sznews.com/content/2025-05/08/content_31561576.htm" },
  { work: "our-home", status: "Winner", award: "Best Emerging Director", festival: "Sweden International Film Festival", href: "https://www.chaozhou.gov.cn/ywdt/czyw/content/post_3953806.html", img: "our-home-sweden-winner.png" },
  { work: "our-home", status: "Winner", award: "Best First Feature Director", festival: "Toronto Independent Film Festival", href: "https://baike.baidu.com/item/%E5%90%B4%E4%BD%B3/64778871", img: "our-home-toronto.png" },
  { work: "a-roadside-banquet", status: "Winner", award: "Best Student Film", festival: "Durban International Film Festival 2023", href: "https://ccadiff.ukzn.ac.za/durban-international-film-festival-announces-2023-awards-winners/", home: 2 },
  { work: "a-roadside-banquet", status: "Winner", award: "Best Film", festival: "Cine Gear Expo Film Competition 2023", href: "https://www.imdb.com/event/ev0008444/2023/1/", img: "a-roadside-banquet-cinegear.png" },
  { work: "a-roadside-banquet", status: "Winner", award: "Award winner", festival: "Macau International Shorts Film Festival", href: "https://www.moviemaker.com/nfmla-infocus-asian-cinema-infocus-immigration/" },
  { work: "paeonia", status: "Winner", award: "Best Sci-Fi", festival: "HollyShorts Film Festival 2024", href: "https://www.hollyshorts.com/news/announcing-the-2024-hollyshorts-award-winners", home: 1 },
  { work: "under-the-thicket", status: "Winner", award: "Best Animated Short", festival: "Las Cruces International Film Festival", href: "https://www.calebworcester.com/underthethicket", home: 4, img: "under-the-thicket-lascruces.png" },
  { work: "dive-into-the-blue", status: "Winner", award: "Film of the Month", festival: "Top Shorts, July 2023", href: "https://www.topshorts.net/post/july-2023" },
  { work: "dive-into-the-blue", status: "Winner", award: "Best Narrative Film", festival: "Top Shorts, July 2023", href: "https://www.topshorts.net/post/july-2023" },
  { work: "dive-into-the-blue", status: "Winner", award: "Best Drama", festival: "Top Shorts, July 2023", href: "https://www.topshorts.net/post/july-2023" },
  { work: "tulpa", status: "Winner", award: "Best Short Film", festival: "Los Angeles Film Awards", href: "https://film.sva.edu/alumni-blog-chun-chieh-wang/", home: 5, img: "tulpa-lafa.png" },
  { work: "tulpa", status: "Winner", award: "Best LGBTQ+ Short Film", festival: "Tokyo International Short Film Festival", href: "https://film.sva.edu/alumni-blog-chun-chieh-wang/", img: "tulpa-tokyo.png" },
  { work: "tulpa", status: "Winner", award: "Winner", festival: "ROMA Short Film Festival", href: "https://film.sva.edu/alumni-blog-chun-chieh-wang/", img: "tulpa-roma.png" },
  { work: "flamingo-in-the-garden", status: "Winner", award: "Best Animation", festival: "Toronto Women Film Festival", href: "https://www.torontofilmmagazine.com/post/women-s-voices-at-the-toronto-women-film-festival", home: 6 },
  { work: "flamingo-in-the-garden", status: "Winner", award: "Best Director", festival: "Animation Screenings Film Festival, 7th edition", href: "https://www.livescreeningsfilmfestival.com/event/the-7th-edition-animation" },
  { work: "flamingo-in-the-garden", status: "Winner", award: "Outstanding Achievement, Animation Short", festival: "Indie Short Fest, April–May 2026", href: "https://indieshortfest.com/award-winners-april-may-2026/" },
  { work: "our-home", status: "Nominee", award: "Best Foreign Language Film", festival: "Sweden International Film Festival", href: "https://view.inews.qq.com/a/20250507A091P100", img: "our-home-sweden-selection.png" },
  { work: "a-roadside-banquet", status: "Nominee", award: "Best Narrative Short", festival: "Hawaii International Film Festival 2023", href: "https://www.imdb.com/event/ev0000315/2023/1/", img: "a-roadside-banquet-hiff.png" },
  { work: "a-roadside-banquet", status: "Nominee", award: "Best International Short, Drama", festival: "NewFilmmakers LA Awards", href: "https://variety.com/2025/film/news/newfilmmakers-la-nominees-jury-1236395681/" },
  { work: "a-roadside-banquet", status: "Nominee", award: "Narrative Short", festival: "Seattle Asian American Film Festival 2024", href: "https://seattleaaff.org/2023-11/2024-saaff-awards/" },
  { work: "a-roadside-banquet", status: "Nominee", award: "Young Director Award", festival: "YDA", href: "https://www.filmindependent.org/talent/peiqi-peng/", img: "a-roadside-banquet-yda.png" },
  { work: "a-roadside-banquet", status: "Nominee", award: "Finalist", festival: "Fine Cut Festival of Films 2023", img: "a-roadside-banquet-fine-cut.png" },
  { work: "a-roadside-banquet", status: "Nominee", award: "Best Actress", festival: "Vaughan International Film Festival 2023", img: "a-roadside-banquet-vff.png" },
  { work: "dive-into-the-blue", status: "Nominee", award: "Best of Fest", festival: "10th Annual Top Shorts 2024", href: "https://www.topshorts.net/post/10annual" },
  { work: "tulpa", status: "Nominee", award: "Nominee", festival: "Tietê International Film Awards", href: "https://film.sva.edu/alumni-blog-chun-chieh-wang/", img: "tulpa-tiete.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "American Pavilion Showcase", festival: "Cannes 2024", href: "https://www.filmindependent.org/talent/peiqi-peng/" },
  { work: "a-roadside-banquet", status: "Selection", award: "Main Competition", festival: "FIRST International Film Festival Xining 2023", img: "a-roadside-banquet-first.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Cleveland International Film Festival", img: "a-roadside-banquet-cleveland.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Los Angeles Asian Pacific Film Festival 2023", img: "a-roadside-banquet-laapff.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Newport Beach Film Festival 2023", img: "a-roadside-banquet-newport-beach.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "46th Asian American International Film Festival, New York 2023", img: "a-roadside-banquet-aaiff.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "New Orleans Film Festival 2023", img: "a-roadside-banquet-new-orleans.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "BendFilm Festival 2023", img: "a-roadside-banquet-bendfilm.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "San Diego Asian Film Festival 2023", img: "a-roadside-banquet-sdaff.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Sarasota Film Festival 2023", img: "a-roadside-banquet-sarasota.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Catalina Film Festival 2023", img: "a-roadside-banquet-catalina.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Houston Asian American & Pacific Islander Film Festival 2023", img: "a-roadside-banquet-houston.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Topaz Film Festival 2023", img: "a-roadside-banquet-topaz.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Bolton International Film Festival 2023", img: "a-roadside-banquet-bolton.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Isiphethu International Student Film Festival 2023", img: "a-roadside-banquet-isiphethu.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Katra Film Series 2023", img: "a-roadside-banquet-katra.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "The Valley Film Festival 2023", img: "a-roadside-banquet-valley.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Narrative Shorts Showcase", festival: "New York Asian Film Festival", img: "a-roadside-banquet-nyaff.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "27th Vancouver Asian Film Festival 2023", img: "a-roadside-banquet-vaff.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "SLASH Festival des fantastischen Films, Vienna 2023", img: "a-roadside-banquet-slash.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Berlin NewGen Chinese Film Festival 2023", img: "a-roadside-banquet-berlin.png" },
  { work: "a-roadside-banquet", status: "Selection", award: "Official Selection", festival: "Apollo Global Music Awards 2024", img: "a-roadside-banquet-agma.png" },
  { work: "paeonia", status: "Selection", award: "Official Selection", festival: "AFI FEST 2023", href: "https://www.afi.com/press/afi-fest-2023-announces-full-festival-lineup/" },
  { work: "under-the-thicket", status: "Selection", award: "Official Selection", festival: "Suzanne Awards (Blender Festival) 2024", href: "https://www.calebworcester.com/underthethicket", img: "under-the-thicket-suzanne.png" },
  { work: "under-the-thicket", status: "Selection", award: "Official Selection", festival: "Kansas City Underground Film Festival 2024", href: "https://www.calebworcester.com/underthethicket", img: "under-the-thicket-kcuff.png" },
  { work: "under-the-thicket", status: "Press", award: "Near-perfect animated shorts, No. 8", festival: "Collider", href: "https://collider.com/near-perfect-animated-short-films-last-5-years/" },
  { work: "dive-into-the-blue", status: "Selection", award: "Shorts Program", festival: "Boston Asian American Film Festival 2024", href: "https://artsemerson.org/events/the-boston-asian-american-film-festival-shorts-program-2024/" },
  { work: "tulpa", status: "Selection", award: "First Look 2023", festival: "Museum of the Moving Image, New York", href: "https://movingimage.org/event/love-life/" },
  { work: "flamingo-in-the-garden", status: "Selection", award: "Official Selection", festival: "Athens Animfest 2026", href: "https://athensanimfest.eu/2026/en/movies/" },
  { work: "flamingo-in-the-garden", status: "Selection", award: "Official Selection", festival: "Animation Block Party 2026, New York", href: "https://www.animationblock.com/2026" },
  { work: "flamingo-in-the-garden", status: "Selection", award: "Official Selection", festival: "Feinaki Beijing Animation Week 2025", href: "https://feinaki.com/2025_en", img: "flamingo-feinaki.png" },
  { work: "life-with-cats", status: "Platform", award: "110M+ plays · rated 9.8", festival: "Bilibili Original Documentary", href: "https://www.bilibili.com/bangumi/play/ss72882" },
  { work: "my-wiggly-friend", status: "Platform", award: "Streaming worldwide", festival: "Netflix", href: "https://www.netflix.com/title/81648415" },
  { work: "batsumaru", status: "Selection", award: "Showcase line-up", festival: "Seattle Indies Expo 2022", href: "https://six.seattleindies.org/2022/" },
];

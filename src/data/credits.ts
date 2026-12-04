// Credits for titles without a page of their own, listed under "More credits"
// on the works page, newest first. Titles with a page live in works.ts.

import type { Kind } from './works';

export interface Credit {
  year: string;
  title: string;
  zh?: string; // Chinese title
  kind: Kind; // which filter chip shows it
  format: string;
  by: string; // director, developer or studio
}

export const moreCredits: Credit[] = [
  { year: "2023", title: "Let Love Prolong Life", zh: "让爱延续生命", kind: "film", format: "Short film", by: "Dir. Wu Jia" },
  { year: "2022", title: "Kristine Is Not Well", kind: "film", format: "Interactive VR film", by: "" },
  { year: "2022", title: "Millennium Project", zh: "00计划", kind: "film", format: "Short film", by: "Dir. Yifan Zhang" },
  { year: "2022", title: "The Oversea Call", kind: "film", format: "Short film", by: "Dir. Alianora (Nan) Zou" },
  { year: "2021", title: "Type Fighter", kind: "games", format: "Platform game", by: "Dev. Mike Smith" },
  { year: "2021", title: "WIP", kind: "animation", format: "Animated short", by: "Dir. Donglan Li" },
  { year: "2021", title: "Lucky Me", kind: "film", format: "Short film", by: "Dir. Melody Mehryan" },
  { year: "2020", title: "The Room", kind: "film", format: "Short film", by: "Dir. Richard Xiong" },
  { year: "2020", title: "Death Plants", kind: "film", format: "Short film", by: "Dir. Christl Stringer" },
  { year: "2020", title: "A Homeless Fable", kind: "film", format: "Musical", by: "Dir. Elizabeth Perry" },
  { year: "2020", title: "Silent Ride", kind: "documentary", format: "Documentary", by: "Dir. Yuan Yue" },
  { year: "2020", title: "On a Roll", kind: "film", format: "Short film", by: "Dir. Christl Stringer" },
  { year: "2020", title: "La Vida de un Latero", kind: "documentary", format: "Documentary", by: "Dir. Madeline Gunderson" },
  { year: "2019", title: "The Art of the Start", kind: "animation", format: "Animated short", by: "Dir. Jezreel Batista Palmero" },
];

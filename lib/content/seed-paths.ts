import type { LearningPath } from "./types";

export const seedPaths: LearningPath[] = [
  {
    id: "path-01",
    slug: "chemen-debitan",
    title_ht: "Chemen Debitan",
    description_ht:
      "Yon premye chemen kalm pou moun ki tande pawòl la pou premye fwa.",
    audience: "Debitan",
    sort_order: 1,
    lesson_slugs: [
      "kisa-izlam-ye",
      "kiyes-allah-ye",
      "poukisa-nou-egziste",
      "tawhid",
      "pwofet-muhammad",
      "koran-an",
    ],
  },
  {
    id: "path-02",
    slug: "chemen-kretyen",
    title_ht: "Chemen pou Vizitè Kretyen",
    description_ht:
      "Pou Kretyen ki kirye — kòmanse pa pwen yo komen, jwenn diferans yo ak pè.",
    audience: "Kretyen",
    sort_order: 2,
    lesson_slugs: [
      "jezi-nan-izlam",
      "pwofet-muhammad",
      "kiyes-allah-ye",
      "tawhid",
      "koran-an",
    ],
  },
  {
    id: "path-03",
    slug: "chemen-reve",
    title_ht: "Chemen pou Nouvo Mizilman",
    description_ht:
      "Premye pa apre Shahada — sa pou aprann, sa pou pratike, ak pasyans.",
    audience: "Nouvo Mizilman",
    sort_order: 3,
    lesson_slugs: ["danje-vodou", "tawhid", "koran-an", "pwofet-muhammad"],
  },
];

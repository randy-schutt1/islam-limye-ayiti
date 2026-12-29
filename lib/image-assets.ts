export const heroImage = {
  src: "/images/hero/haiti-fort-hero.png",
  alt: "Kòt Ayiti ak yon fò istorik anba limyè solèy leve",
};

export const scriptureBandImage = {
  src: "/images/bands/quran-lantern-band.png",
  alt: "Kor'an ouvè sou yon sipò ak yon lanp limen",
};

type ImageAsset = { src: string; alt: string };

export const categoryImages: Record<string, ImageAsset> = {
  "kisa-izlam-ye": {
    src: "/images/categories/kisa-izlam-ye.png",
    alt: "Yon pòtay ouvè ak limyè solèy",
  },
  "kiyes-allah-ye": {
    src: "/images/categories/kiyes-allah-ye.png",
    alt: "Reyon limyè sou mòn yo",
  },
  "poukisa-nou-egziste": {
    src: "/images/categories/poukisa-nou-egziste.png",
    alt: "Yon chemen anba yon pyebwa nan solèy leve",
  },
  tawhid: {
    src: "/images/categories/tawhid.png",
    alt: "Yon lanp anba yon sèl reyon limyè",
  },
  "pwofet-muhammad": {
    src: "/images/categories/pwofet-muhammad.png",
    alt: "Achitekti sakre ak yon gwo dòm vèt",
  },
  "koran-an": {
    src: "/images/categories/koran-an.png",
    alt: "Kor'an sou yon sipò an bwa",
  },
  "apre-lanmo": {
    src: "/images/categories/apre-lanmo.png",
    alt: "Yon chemen k ap mennen nan limyè",
  },
  "jezi-nan-izlam": {
    src: "/images/categories/jezi-nan-izlam.png",
    alt: "Branch oliv devan yon peyizaj trankil",
  },
  "danje-vodou": {
    src: "/images/categories/danje-vodou.png",
    alt: "Yon bouji ak limyè ki antre nan lonbraj",
  },
  "ere-sou-izlam": {
    src: "/images/categories/ere-sou-izlam.png",
    alt: "Pano direksyon an bwa anba syèl cho",
  },
  hijab: {
    src: "/images/categories/hijab.png",
    alt: "Yon twal ble pliye ak flè blan",
  },
  "dwa-fanm": {
    src: "/images/categories/dwa-fanm.png",
    alt: "Yon balans sou twal flè ayisyen",
  },
};

const articleImageAlts: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(categoryImages).map(([slug, image]) => [slug, image.alt]),
  ),
  "kisa-izlam-ye": "Yon fa bò lanmè anba limyè solèy leve",
};

export const articleCoverImages: Record<string, ImageAsset> = Object.fromEntries(
  Object.keys(articleImageAlts).map((slug) => [
    slug,
    {
      src: `/images/articles/${slug}-cover-fitted.png`,
      alt: articleImageAlts[slug],
    },
  ]),
);

export const articleCardImages: Record<string, ImageAsset> = Object.fromEntries(
  Object.keys(articleImageAlts).map((slug) => [
    slug,
    {
      src: `/images/articles/${slug}-card.png`,
      alt: articleImageAlts[slug],
    },
  ]),
);

export function getCategoryImage(slug: string) {
  return categoryImages[slug] ?? categoryImages["kisa-izlam-ye"];
}

export function getArticleCoverImage(slug: string, categorySlug: string) {
  return articleCoverImages[slug] ?? getCategoryImage(categorySlug);
}

export function getArticleCardImage(slug: string, categorySlug: string) {
  return articleCardImages[slug] ?? getArticleCoverImage(slug, categorySlug);
}

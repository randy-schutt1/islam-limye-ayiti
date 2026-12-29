export type Lang = "ht" | "fr" | "en";

export type Category = {
  id: string;
  slug: string;
  number: string;
  title_ht: string;
  description_ht: string;
  icon: string;
  sort_order: number;
};

export type Article = {
  id: string;
  slug: string;
  category_slug: string;
  title_ht: string;
  excerpt_ht: string;
  body_ht: string;
  cover_image_url?: string;
  reading_time_min: number;
  status: "draft" | "published" | "archived";
  published_at: string;
  author: string;
  /** Set on posts written by the blog engine (see engine/README.md). */
  kind?: "blog";
  updated_at?: string;
  sources?: { title: string; url?: string }[];
};

export type LearningPath = {
  id: string;
  slug: string;
  title_ht: string;
  description_ht: string;
  audience: string;
  cover_image_url?: string;
  sort_order: number;
  lesson_slugs: string[];
};

export type FaqItem = {
  id: string;
  question_ht: string;
  answer_ht: string;
  category_slug?: string;
  is_featured: boolean;
  sort_order: number;
};

export type Question = {
  id: string;
  body: string;
  category_slug?: string;
  reply_email?: string;
  status: "pending" | "answered" | "rejected";
  admin_answer?: string;
  answered_at?: string;
  created_at: string;
};

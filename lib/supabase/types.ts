// Placeholder DB types — regenerate in Phase 2 with:
//   supabase gen types typescript --local > lib/supabase/types.ts
// Until that runs, we declare a permissive shape covering every table the app
// touches so server/client code typechecks cleanly in seed-only mode.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type Row<T extends Record<string, unknown>> = {
  Row: T;
  Insert: Partial<T>;
  Update: Partial<T>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      profiles: Row<{
        id: string;
        display_name: string | null;
        avatar_url: string | null;
        preferred_lang: "ht" | "fr" | "en";
        role: "user" | "admin";
        created_at: string;
      }>;
      categories: Row<{
        id: string;
        slug: string;
        title_ht: string;
        title_fr: string | null;
        title_en: string | null;
        description_ht: string | null;
        icon: string | null;
        sort_order: number;
        created_at: string;
      }>;
      articles: Row<{
        id: string;
        slug: string;
        category_id: string | null;
        title_ht: string;
        title_fr: string | null;
        title_en: string | null;
        excerpt_ht: string | null;
        body_ht: string;
        body_fr: string | null;
        body_en: string | null;
        cover_image_url: string | null;
        reading_time_min: number | null;
        status: "draft" | "published" | "archived";
        published_at: string | null;
        author_id: string | null;
        created_at: string;
        updated_at: string;
      }>;
      learning_paths: Row<{
        id: string;
        slug: string;
        title_ht: string;
        description_ht: string | null;
        audience: string | null;
        cover_image_url: string | null;
        sort_order: number;
        created_at: string;
      }>;
      lessons: Row<{
        id: string;
        path_id: string;
        article_id: string;
        sort_order: number;
      }>;
      progress: Row<{
        user_id: string;
        article_id: string;
        completed_at: string;
      }>;
      bookmarks: Row<{
        user_id: string;
        article_id: string;
        created_at: string;
      }>;
      questions: Row<{
        id: string;
        body: string;
        category_id: string | null;
        reply_email: string | null;
        status: "pending" | "answered" | "rejected";
        admin_answer: string | null;
        answered_at: string | null;
        created_at: string;
      }>;
      newsletter_signups: Row<{
        id: string;
        email: string;
        name: string | null;
        created_at: string;
      }>;
      faq_items: Row<{
        id: string;
        question_ht: string;
        answer_ht: string;
        category_id: string | null;
        sort_order: number;
        is_featured: boolean;
      }>;
      page_views: Row<{
        id: number;
        path: string;
        referrer: string | null;
        user_agent: string | null;
        created_at: string;
      }>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

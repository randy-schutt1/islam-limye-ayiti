import {
  getArticles,
  getCategories,
  getLearningPaths,
  isSupabaseConfigured,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { BookOpen, MessageSquare, Map, Tags } from "lucide-react";

export const metadata = buildMetadata({
  title: "Admin · Tablo",
  path: "/admin",
});

export default async function AdminDashboard() {
  const [articles, categories, paths] = await Promise.all([
    getArticles(),
    getCategories(),
    getLearningPaths(),
  ]);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="font-display text-3xl tracking-tight text-ink">
          Tablo administrasyon
        </h1>
        <p className="mt-2 text-sm text-muted">
          {isSupabaseConfigured
            ? "Lyezon dirèk ak Supabase aktif."
            : "Mòd seed sèlman — mete kle Supabase yo nan .env.local pou aktive lyezon dirèk."}
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <Stat icon={BookOpen} label="Atik pibliye" value={articles.length} />
        <Stat icon={MessageSquare} label="Kesyon pann" value={0} />
        <Stat icon={Map} label="Chemen" value={paths.length} />
        <Stat icon={Tags} label="Kategori" value={categories.length} />
      </section>

      <section>
        <h2 className="mb-4 font-display text-xl text-ink">
          7 dènye jou — vizit
        </h2>
        <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-royal/15 bg-white/70 text-sm text-muted">
          Tablo gràfik vini lè Vercel Analytics konekte.
        </div>
      </section>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-royal/10 bg-white/70 p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-royal/8 text-royal">
          <Icon className="h-4 w-4" />
        </span>
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
      </div>
      <p className="mt-3 font-display text-2xl text-ink">{value}</p>
    </div>
  );
}

import {
  BookOpen,
  CircleHelp,
  HandHeart,
  ShieldQuestion,
  Sparkles,
  Users,
} from "lucide-react";
import { getCategories } from "@/lib/content";
import { CategoryCard } from "./category-card";
import { HomepageSidebar } from "./homepage-sidebar";

const tabs = [
  { label: "Tout Sijè", icon: BookOpen, active: true },
  { label: "Fondasyon", icon: Sparkles },
  { label: "Kwayans", icon: ShieldQuestion },
  { label: "Kesyon Enpòtan", icon: CircleHelp },
  { label: "Fanm nan Izlam", icon: HandHeart },
  { label: "Aksyon", icon: Users },
];

export async function CategoryGrid() {
  const categories = await getCategories();

  return (
    <section
      id="kategori-grid"
      aria-labelledby="kategori-title"
      className="scroll-mt-24 bg-white"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-4 pb-5 lg:px-9">
        <div className="mb-4">
          <h2
            id="kategori-title"
            className="font-display text-2xl font-extrabold tracking-normal text-royal-900 md:text-[1.7rem]"
          >
            Eksplore sijè yo pa kategori
          </h2>
        </div>

        <div className="mb-5 flex gap-6 overflow-x-auto border-b border-royal/10">
          {tabs.map(({ label, icon: Icon, active }) => (
            <button
              key={label}
              type="button"
              className={`flex shrink-0 items-center gap-2 border-b-2 px-3 pb-3 pt-2 text-sm font-extrabold ${
                active
                  ? "border-royal text-royal"
                  : "border-transparent text-royal-900/80"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${active ? "text-royal" : "text-crimson"}`}
                aria-hidden
              />
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_232px] xl:grid-cols-[1fr_240px]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
          <HomepageSidebar />
        </div>
      </div>
    </section>
  );
}

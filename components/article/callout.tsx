import { Info, Sparkles, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "info" | "note" | "gentle";

const styles: Record<Variant, { bg: string; ring: string; icon: React.ReactNode; label: string }> = {
  info: {
    bg: "bg-royal-50",
    ring: "ring-royal/20",
    icon: <Info className="h-4 w-4 text-royal" />,
    label: "Nòt",
  },
  note: {
    bg: "bg-sand/70",
    ring: "ring-royal/10",
    icon: <Sparkles className="h-4 w-4 text-gold-600" />,
    label: "Sonje",
  },
  gentle: {
    bg: "bg-sage/10",
    ring: "ring-sage/30",
    icon: <Heart className="h-4 w-4 text-sage-600" />,
    label: "Avèk swen",
  },
};

export function Callout({
  type = "info",
  children,
  className,
}: {
  type?: Variant;
  children: React.ReactNode;
  className?: string;
}) {
  const s = styles[type];
  return (
    <aside
      className={cn(
        "not-prose my-6 flex gap-3 rounded-2xl p-4 ring-1",
        s.bg,
        s.ring,
        className,
      )}
    >
      <div className="mt-0.5 shrink-0">{s.icon}</div>
      <div className="flex-1 text-sm leading-relaxed text-ink">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">
          {s.label}
        </p>
        {children}
      </div>
    </aside>
  );
}

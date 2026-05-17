import { MessageCircle, ShieldCheck, HeartHandshake } from "lucide-react";

const items = [
  { icon: MessageCircle, label: "Pawòl klè" },
  { icon: ShieldCheck, label: "Repons onèt" },
  { icon: HeartHandshake, label: "San jijman" },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Sa nou pwomèt"
      className="border-y border-royal/10 bg-cream"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-10 md:grid-cols-3 md:gap-10">
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3 text-ink"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-royal/8 text-royal">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <p className="font-display text-base font-medium tracking-tight">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

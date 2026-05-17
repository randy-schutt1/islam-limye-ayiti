import Link from "next/link";
import { Mail, MessageCircleQuestion, Globe } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Kontakte Nou",
  description: "Ekri nou — pou kolaborasyon, sijesyon, oswa korespondans.",
  path: "/kontakte-nou",
});

const channels = [
  {
    icon: MessageCircleQuestion,
    title: "Yon kesyon sou Izlam?",
    body: "Itilize fòm anonim — se chemen ki pi rapid pou jwenn yon repons.",
    cta: { href: "/poze-kesyon", label: "Poze yon kesyon" },
  },
  {
    icon: Mail,
    title: "Kontak jeneral",
    body: "Pou kolaborasyon, fidbak, oswa nouvèl, ekri nou nan kontak@limye-ayiti.org.",
    cta: { href: "mailto:kontak@limye-ayiti.org", label: "Ekri yon imèl" },
  },
  {
    icon: Globe,
    title: "Sou kominote a",
    body: "Nou ap konstwi yon piti ti rezo Ayisyen ki ankò ap aprann. Si w vle ede, di nou.",
    cta: { href: "/poze-kesyon", label: "Konekte ak nou" },
  },
];

export default function KontakteNouPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-crimson-700">
          Kontakte Nou
        </p>
        <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Pale ak nou.
        </h1>
        <p className="mt-4 text-lg text-muted">
          Plizyè fason — chwazi sa ki pi konfòtab pou ou.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {channels.map(({ icon: Icon, title, body, cta }) => (
          <div
            key={title}
            className="flex flex-col rounded-2xl border border-royal/10 bg-white p-6"
          >
            <span className="mb-4 grid h-10 w-10 place-items-center rounded-2xl bg-royal/8 text-royal">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="font-display text-lg text-ink">{title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted">{body}</p>
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="mt-5 self-start"
            >
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { MessageCircleQuestion } from "lucide-react";

export function HomepageSidebar() {
  return (
    <aside className="flex flex-col justify-center rounded-lg border border-royal/10 bg-[#f7f8fb] p-6 shadow-[0_10px_30px_-24px_rgba(11,46,138,0.55)]">
      <div className="pb-7">
        <h3 className="font-display text-xl font-extrabold leading-snug text-royal-900">
          Pare pou w pran pwochen etap la?
        </h3>
        <p className="mt-4 text-sm font-semibold leading-relaxed text-ink/80">
          Aprann kijan pou w vin Mizilman ak sa sa vle di rejèlman.
        </p>
        <Link
          href="/chemen/chemen-debitan"
          className="mt-7 inline-flex w-full items-center justify-center rounded-md bg-crimson px-4 py-3 text-center text-sm font-extrabold leading-tight text-white shadow-[0_12px_24px_-14px_rgba(214,31,44,0.85)] transition hover:bg-crimson-700"
        >
          Kijan pou w vin Mizilman?
        </Link>
      </div>

      <div className="border-t border-royal/10 pt-7">
        <h3 className="font-display text-xl font-extrabold leading-snug text-royal-900">
          Ou gen kesyon?
        </h3>
        <p className="mt-4 text-sm font-semibold leading-relaxed text-ink/80">
          Nou la pou ede w. Pa ezite kontakte nou.
        </p>
        <Link
          href="/kontakte-nou"
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md border border-crimson bg-white px-4 py-3 text-sm font-extrabold text-crimson transition hover:bg-crimson hover:text-white"
        >
          <MessageCircleQuestion className="h-4 w-4" aria-hidden />
          Kontakte Nou
        </Link>
      </div>
    </aside>
  );
}

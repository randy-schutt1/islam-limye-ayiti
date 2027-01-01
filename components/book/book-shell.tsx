import { Amiri, Amiri_Quran } from "next/font/google";
import "./book.css";

const arabic = Amiri({
  variable: "--font-book-arabic",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  preload: false,
});

const quran = Amiri_Quran({
  variable: "--font-book-quran",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  preload: false,
});

export function BookShell({
  draft,
  children,
}: {
  draft: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`${arabic.variable} ${quran.variable}`}>
      {draft && (
        <p className="bg-crimson-700 px-6 py-2 text-center text-sm font-semibold text-white">
          Bouyon: yon savan poko revize liv sa a. Tanpri, pa pataje l.
        </p>
      )}
      {children}
    </div>
  );
}

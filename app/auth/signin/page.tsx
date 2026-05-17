import { Suspense } from "react";
import { Logo } from "@/components/shared/logo";
import { SignInPanel } from "@/components/shared/sign-in-panel";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Konekte",
  description: "Konekte pou sere atik, swiv pwogre w, ak kontinye aprantisaj w.",
  path: "/auth/signin",
});

export default function SignInPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-cream px-6">
      <div className="w-full max-w-md">
        <div className="mb-10 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-3xl border border-royal/10 bg-white/80 p-8 shadow-soft">
          <h1 className="font-display text-2xl text-ink">Konekte</h1>
          <p className="mt-2 text-sm text-muted">
            Konekte ak Google oswa ak yon lyen majik (san modpas).
          </p>
          <Suspense>
            <SignInPanel />
          </Suspense>
        </div>
        <p className="mt-6 text-center text-xs text-muted">
          Lè w konekte ou aksepte ke nou kenbe pwogre w ak makedlivre w.
        </p>
      </div>
    </div>
  );
}

import { buildMetadata } from "@/lib/seo";
import { readNotificationSettings } from "@/lib/content/notifications";
import { NotificationSettingsForm } from "@/components/admin/notification-settings";

export const metadata = buildMetadata({
  title: "Admin · Notifikasyon",
  path: "/admin/notifikasyon",
});

export const dynamic = "force-dynamic";

export default async function NotificationSettingsPage() {
  const settings = await readNotificationSettings();
  const resendConfigured = Boolean(process.env.RESEND_API_KEY);

  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-3xl tracking-tight text-ink">
          Notifikasyon kesyon
        </h1>
        <p className="mt-2 text-sm text-muted">
          Kontwole ki moun ki resevwa yon imèl chak fwa yon vizitè soumèt yon
          kesyon sou sit la. Chanjman yo aplike imedyatman.
        </p>
        {!resendConfigured && (
          <div className="mt-4 rounded-xl border border-amber-300/40 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <strong>Atansyon:</strong> <code>RESEND_API_KEY</code> pa konfigire
            sou Vercel — paramèt yo ap anrejistre, men pa gen okenn imèl k ap
            voye toutotan ke kle a pa ajoute.
          </div>
        )}
      </header>

      <NotificationSettingsForm initial={settings} />
    </div>
  );
}

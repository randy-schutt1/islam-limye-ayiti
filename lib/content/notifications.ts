import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { commitFileToGithub } from "@/lib/github/commit";

const SETTINGS_DIR = path.join(process.cwd(), "lib", "content", "settings");
const SETTINGS_FILE = path.join(SETTINGS_DIR, "notifications.json");
const REPO_RELATIVE_PATH = "lib/content/settings/notifications.json";

const GH_OWNER = "abdarrazzaq981";
const GH_REPO = "islam-limye-ayiti";
const GH_BRANCH = "main";

export type NotificationSettings = {
  to: string[];
  cc: string[];
  bcc: string[];
  /** Optional reply-to override (defaults to From). */
  reply_to?: string;
  updated_at?: string;
};

function defaults(): NotificationSettings {
  const envTo = process.env.QUESTION_NOTIFY_TO;
  const seedTo = envTo
    ? envTo.split(",").map((s) => s.trim()).filter(Boolean)
    : ["schuttr88@gmail.com"];
  return { to: seedTo, cc: [], bcc: [] };
}

function normalize(input: Partial<NotificationSettings>): NotificationSettings {
  const clean = (arr: unknown): string[] =>
    Array.isArray(arr)
      ? arr
          .map((s) => (typeof s === "string" ? s.trim() : ""))
          .filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))
      : [];
  return {
    to: clean(input.to),
    cc: clean(input.cc),
    bcc: clean(input.bcc),
    reply_to:
      typeof input.reply_to === "string" && input.reply_to.trim()
        ? input.reply_to.trim()
        : undefined,
    updated_at: new Date().toISOString(),
  };
}

export async function readNotificationSettings(): Promise<NotificationSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<NotificationSettings>;
    const merged = { ...defaults(), ...parsed };
    // Make sure 'to' is never empty — fall back to defaults if cleared.
    if (!merged.to || merged.to.length === 0) merged.to = defaults().to;
    return merged as NotificationSettings;
  } catch {
    return defaults();
  }
}

export async function writeNotificationSettings(
  next: Partial<NotificationSettings>,
): Promise<NotificationSettings> {
  const normalized = normalize(next);
  if (normalized.to.length === 0) {
    throw new Error("At least one 'to' recipient is required");
  }
  const payload = JSON.stringify(normalized, null, 2) + "\n";

  // On Vercel (production) the filesystem is read-only; commit to GitHub.
  // Locally (no GITHUB_TOKEN or running dev server), write to disk.
  if (process.env.GITHUB_TOKEN && process.env.VERCEL) {
    await commitFileToGithub({
      owner: GH_OWNER,
      repo: GH_REPO,
      branch: GH_BRANCH,
      path: REPO_RELATIVE_PATH,
      content: payload,
      message: "Update question-notification recipients",
    });
  } else {
    await fs.mkdir(SETTINGS_DIR, { recursive: true });
    const tmp = `${SETTINGS_FILE}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmp, payload, "utf8");
    await fs.rename(tmp, SETTINGS_FILE);
  }

  return normalized;
}

/**
 * Send the new-question notification via Resend.
 * Resend's HTTP API is called directly — no package dependency.
 * If RESEND_API_KEY is missing, this no-ops and logs (so dev still works).
 */
export async function sendQuestionNotification(opts: {
  body: string;
  category_slug?: string | null;
  reply_email?: string | null;
}): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(
      "[notify] RESEND_API_KEY missing — skipping email send",
    );
    return { sent: false, reason: "no_api_key" };
  }

  const settings = await readNotificationSettings();
  const from =
    process.env.RESEND_FROM ?? "Islam Limyè Ayiti <onboarding@resend.dev>";

  const subject = `Nouvo kesyon — ${opts.body.slice(0, 60).replace(/\s+/g, " ")}${
    opts.body.length > 60 ? "…" : ""
  }`;

  const adminUrl =
    (process.env.NEXT_PUBLIC_SITE_URL ??
      "https://islam-limye-ayiti.vercel.app") + "/admin/kesyon";

  const text = [
    "Yon nouvo kesyon anonim te soumèt sou sit la.",
    "",
    `Kategori: ${opts.category_slug || "(pa espesifye)"}`,
    `Imèl repons (si moun nan bay youn): ${opts.reply_email || "(anonim)"}`,
    "",
    "Kesyon:",
    opts.body,
    "",
    `Reponn nan admin: ${adminUrl}`,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:560px;line-height:1.5">
      <h2 style="margin:0 0 12px;font-size:16px">Nouvo kesyon sou Izlam Limyè Ayiti</h2>
      <p style="margin:0 0 4px"><strong>Kategori:</strong> ${escapeHtml(opts.category_slug || "(pa espesifye)")}</p>
      <p style="margin:0 0 16px"><strong>Imèl repons:</strong> ${escapeHtml(opts.reply_email || "(anonim)")}</p>
      <div style="background:#f7f3ea;border-radius:12px;padding:14px 16px;white-space:pre-wrap;color:#1a1a1a">${escapeHtml(opts.body)}</div>
      <p style="margin:18px 0 0"><a href="${adminUrl}" style="color:#1e3a8a">Reponn nan admin →</a></p>
    </div>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: settings.to,
      cc: settings.cc.length ? settings.cc : undefined,
      bcc: settings.bcc.length ? settings.bcc : undefined,
      reply_to: settings.reply_to ?? opts.reply_email ?? undefined,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("[notify] Resend send failed:", res.status, errText);
    return { sent: false, reason: `resend_${res.status}` };
  }
  const ok = (await res.json().catch(() => ({}))) as { id?: string };
  console.info("[notify] Resend accepted", {
    id: ok.id,
    to: settings.to,
    cc: settings.cc,
    bcc: settings.bcc,
    from,
  });
  return { sent: true };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) =>
    c === "&"
      ? "&amp;"
      : c === "<"
        ? "&lt;"
        : c === ">"
          ? "&gt;"
          : c === '"'
            ? "&quot;"
            : "&#39;",
  );
}

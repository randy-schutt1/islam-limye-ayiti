import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { ADMIN_COOKIE_NAME, verifySession } from "@/lib/admin-session";
import {
  readNotificationSettings,
  writeNotificationSettings,
} from "@/lib/content/notifications";

export const runtime = "nodejs";

const emailList = z.array(z.string().email()).default([]);

const schema = z.object({
  to: emailList,
  cc: emailList.optional().default([]),
  bcc: emailList.optional().default([]),
  reply_to: z
    .union([z.string().email(), z.literal("")])
    .optional()
    .transform((v) => (v && v !== "" ? v : undefined)),
});

async function assertAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySession(session);
}

export async function GET() {
  if (!(await assertAdmin())) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const settings = await readNotificationSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: Request) {
  if (!(await assertAdmin())) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  let parsed;
  try {
    parsed = schema.parse(await req.json());
  } catch (err) {
    const message = err instanceof Error ? err.message : "invalid";
    return NextResponse.json({ error: message }, { status: 400 });
  }
  if (parsed.to.length === 0) {
    return NextResponse.json(
      { error: "At least one 'to' recipient is required" },
      { status: 400 },
    );
  }
  try {
    const saved = await writeNotificationSettings(parsed);
    return NextResponse.json(saved);
  } catch (err) {
    const message = err instanceof Error ? err.message : "save_failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

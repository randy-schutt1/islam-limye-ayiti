import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "admin_session";
const SESSION_DAYS = 7;

function b64url(buf: Buffer | string): string {
  return Buffer.from(buf)
    .toString("base64")
    .replace(/=+$/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function b64urlDecode(input: string): Buffer {
  const padded =
    input.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (input.length % 4)) % 4);
  return Buffer.from(padded, "base64");
}

function sign(payload: string, secret: string): string {
  return b64url(createHmac("sha256", secret).update(payload).digest());
}

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be set in .env.local (>= 16 chars)",
    );
  }
  return secret;
}

export function signSession(user: string): {
  value: string;
  maxAge: number;
} {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 24 * 60 * 60;
  const payload = b64url(JSON.stringify({ u: user, e: exp }));
  const sig = sign(payload, getSecret());
  return { value: `${payload}.${sig}`, maxAge: SESSION_DAYS * 24 * 60 * 60 };
}

export function verifySession(value: string | undefined): boolean {
  if (!value) return false;
  const [payload, sig] = value.split(".");
  if (!payload || !sig) return false;
  let secret: string;
  try {
    secret = getSecret();
  } catch {
    return false;
  }
  const expected = sign(payload, secret);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  if (!timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(b64urlDecode(payload).toString("utf8")) as {
      u: string;
      e: number;
    };
    if (decoded.e < Math.floor(Date.now() / 1000)) return false;
    return true;
  } catch {
    return false;
  }
}

export function checkCredentials(user: string, pass: string): boolean {
  const expectedUser = process.env.ADMIN_USER ?? "";
  const expectedPass = process.env.ADMIN_PASS ?? "";
  if (!expectedUser || !expectedPass) return false;
  const userA = Buffer.from(user);
  const userB = Buffer.from(expectedUser);
  const passA = Buffer.from(pass);
  const passB = Buffer.from(expectedPass);
  if (userA.length !== userB.length) return false;
  if (passA.length !== passB.length) return false;
  return timingSafeEqual(userA, userB) && timingSafeEqual(passA, passB);
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;

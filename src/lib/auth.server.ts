import {
  getCookie,
  getRequestHeader,
  setResponseHeader,
  useSession as openSession,
} from "@tanstack/react-start/server";
import {
  credentialsMatch,
  readAuthConfig,
  sessionKey,
  type AuthConfig,
} from "./auth-core";
import { clearSignInAttempts, countSignInAttempt } from "./content.server";

const COOKIE = "mahakal_admin";
const MAX_ATTEMPTS = 10;

const session = (config: AuthConfig) =>
  openSession<{ email?: string }>({
    name: COOKIE,
    password: sessionKey(config),
    maxAge: 60 * 60 * 24 * 7,
    sessionHeader: false,
    cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/" },
  });

export async function currentOwner() {
  setResponseHeader("Cache-Control", "private, no-store");
  // Opening a session creates a cookie, so skip that for signed-out visitors.
  if (!getCookie(COOKIE)) return null;
  let config: AuthConfig;
  try {
    config = readAuthConfig(process.env);
  } catch {
    return null;
  }
  const { data } = await session(config);
  return data.email === config.email ? { email: config.email } : null;
}

export async function requireOwner() {
  const owner = await currentOwner();
  if (!owner) throw new Error("Please sign in as the website owner.");
  return owner;
}

export async function signInOwner(email: string, password: string) {
  setResponseHeader("Cache-Control", "private, no-store");
  let config: AuthConfig;
  try {
    config = readAuthConfig(process.env);
  } catch (error) {
    return { ok: false, message: (error as Error).message };
  }
  const ip = getRequestHeader("x-real-ip") ?? "unknown";
  if ((await countSignInAttempt(ip)) > MAX_ATTEMPTS)
    return {
      ok: false,
      message: "Too many attempts. Try again in 15 minutes.",
    };
  if (!credentialsMatch(config, email, password))
    return { ok: false, message: "Wrong email or password." };
  await (await session(config)).update({ email: config.email });
  await clearSignInAttempts(ip);
  return { ok: true, message: "" };
}

export async function signOutOwner() {
  if (!getCookie(COOKIE)) return;
  await (await session(readAuthConfig(process.env))).clear();
}

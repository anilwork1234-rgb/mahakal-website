import { createHash, timingSafeEqual } from "node:crypto";

export const MIN_PASSWORD_LENGTH = 12;
export const MIN_SECRET_LENGTH = 32;

export type AuthConfig = { email: string; password: string; secret: string };

const digest = (value: string) => createHash("sha256").update(value).digest();
const sameText = (a: string, b: string) =>
  timingSafeEqual(digest(a), digest(b));
const normalizeEmail = (email: string) => email.trim().toLowerCase();

/** Reads the owner's credentials, refusing missing or weak values. */
export function readAuthConfig(
  env: Record<string, string | undefined>,
): AuthConfig {
  const email = normalizeEmail(env["ADMIN_EMAIL"] ?? "");
  const password = env["ADMIN_PASSWORD"] ?? "";
  const secret = env["SESSION_SECRET"] ?? "";
  if (
    !email ||
    password.length < MIN_PASSWORD_LENGTH ||
    secret.length < MIN_SECRET_LENGTH
  )
    throw new Error(
      `Admin sign-in is not set up. Set ADMIN_EMAIL, ADMIN_PASSWORD (at least ${MIN_PASSWORD_LENGTH} characters) and SESSION_SECRET (at least ${MIN_SECRET_LENGTH} characters) in your hosting settings, then redeploy.`,
    );
  return { email, password, secret };
}

export function credentialsMatch(
  config: AuthConfig,
  email: string,
  password: string,
) {
  // Evaluate both so the response time does not reveal which one was wrong.
  const emailOk = sameText(normalizeEmail(email), config.email);
  const passwordOk = sameText(password, config.password);
  return emailOk && passwordOk;
}

/** Cookie key. Changing the email, password or secret signs out every session. */
export function sessionKey(config: AuthConfig) {
  return digest(
    JSON.stringify([config.secret, config.email, config.password]),
  ).toString("hex");
}

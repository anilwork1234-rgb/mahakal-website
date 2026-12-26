import { describe, expect, it } from "vitest";
import { credentialsMatch, readAuthConfig, sessionKey } from "@/lib/auth-core";

const env = {
  ADMIN_EMAIL: "Owner@Example.com",
  ADMIN_PASSWORD: "a-long-test-password",
  SESSION_SECRET: "s".repeat(32),
};
describe("Owner sign-in", () => {
  const config = readAuthConfig(env);
  it("accepts the owner, ignoring email case", () =>
    expect(
      credentialsMatch(config, " owner@example.COM ", env.ADMIN_PASSWORD),
    ).toBe(true));
  it("rejects a wrong email or password", () => {
    expect(credentialsMatch(config, "owner@example.com", "wrong")).toBe(false);
    expect(credentialsMatch(config, "x@example.com", env.ADMIN_PASSWORD)).toBe(
      false,
    );
    expect(credentialsMatch(config, "", "")).toBe(false);
  });
  it("refuses missing or weak configuration", () => {
    expect(() => readAuthConfig({})).toThrow();
    expect(() => readAuthConfig({ ...env, ADMIN_PASSWORD: "short" })).toThrow();
    expect(() => readAuthConfig({ ...env, SESSION_SECRET: "short" })).toThrow();
  });
  it("changes the session key when the password changes", () =>
    expect(sessionKey({ ...config, password: "another-password" })).not.toBe(
      sessionKey(config),
    ));
});

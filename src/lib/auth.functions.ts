import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const credentials = z.object({
  email: z.string().max(200),
  password: z.string().max(200),
});

export const getOwner = createServerFn({ method: "GET" }).handler(async () => {
  const { currentOwner } = await import("./auth.server");
  return currentOwner();
});
export const signIn = createServerFn({ method: "POST" })
  .inputValidator((d) => credentials.parse(d))
  .handler(async ({ data }) => {
    const { signInOwner } = await import("./auth.server");
    return signInOwner(data.email, data.password);
  });
export const signOut = createServerFn({ method: "POST" }).handler(async () => {
  const { signOutOwner } = await import("./auth.server");
  await signOutOwner();
  return { ok: true };
});

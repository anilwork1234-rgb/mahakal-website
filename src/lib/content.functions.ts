import { createServerFn } from "@tanstack/react-start";
import { pageSchema, settingsSchema } from "./content";
export const getSite = createServerFn({ method: "GET" }).handler(async () => {
  const { readSite } = await import("./content.server");
  return readSite();
});
export const getAdminSite = createServerFn({ method: "GET" }).handler(
  async () => {
    const { readSite, requireOwner } = await import("./content.server");
    await requireOwner();
    return readSite(true);
  },
);
export const savePage = createServerFn({ method: "POST" })
  .inputValidator((d) => pageSchema.parse(d))
  .handler(async ({ data }) => {
    const { requireOwner, writePage } = await import("./content.server");
    await requireOwner();
    await writePage(data);
    return { saved: true };
  });
export const saveSettings = createServerFn({ method: "POST" })
  .inputValidator((d) => settingsSchema.parse(d))
  .handler(async ({ data }) => {
    const { requireOwner, writeSettings } = await import("./content.server");
    await requireOwner();
    await writeSettings(data);
    return { saved: true };
  });

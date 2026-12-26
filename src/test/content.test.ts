import { describe, expect, it } from "vitest";
import { pageSchema, settingsSchema, pageHead } from "@/lib/content";
import { seedPages } from "@/lib/seed-content";
describe("Content management", () => {
  it("accepts the reference page data", () =>
    seedPages.forEach((p) =>
      expect(pageSchema.safeParse(p).success).toBe(true),
    ));
  it("rejects unsafe page slugs", () =>
    expect(
      pageSchema.safeParse({ ...seedPages[0], slug: "../admin" }).success,
    ).toBe(false));
  it("rejects executable contact links", () =>
    expect(
      settingsSchema.safeParse({
        name: "Mahakal",
        whatsapp: "",
        telegram: "javascript:alert(1)",
        siteUrl: "",
      }).success,
    ).toBe(false));
  it("does not invent a public canonical domain", () =>
    expect(pageHead(seedPages[0], "/").links[0]?.href).toBe("/"));
});

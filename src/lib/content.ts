import { z } from "zod";

export const pageSchema = z.object({
  slug: z
    .string()
    .regex(/^(home|[a-z0-9]+(?:-[a-z0-9]+)*)$/)
    .max(100),
  title: z.string().trim().min(1).max(180),
  description: z.string().trim().min(1).max(320),
  body: z.string().max(100000),
  published: z.boolean(),
});
export type ContentPage = z.infer<typeof pageSchema>;
export const settingsSchema = z.object({
  name: z.string().trim().min(1).max(80),
  whatsapp: z.string().regex(/^\d{8,15}$|^$/),
  telegram: z.string().regex(/^https:\/\/t\.me\/[a-zA-Z0-9_]+$|^$/),
  siteUrl: z
    .string()
    .refine(
      (v) => !v || /^https:\/\/[^/\s]+$/.test(v),
      "Use an HTTPS address without a trailing slash",
    ),
});
export type SiteSettings = z.infer<typeof settingsSchema>;
export const defaultSettings: SiteSettings = {
  name: "Mahakal",
  whatsapp: "",
  telegram: "",
  siteUrl: "",
};
export const ownerId = "5070ec81-debf-49f0-9d3c-eea422864c87";
export function isOwner(id: string | undefined) {
  return id === ownerId;
}
export function pageHead(
  page: ContentPage | undefined,
  path: string,
  siteUrl = "",
) {
  const title = page?.title ?? "Page not found | Mahakal Book";
  const description =
    page?.description ?? "Explore Mahakal Book guides and support.";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl + path },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!page ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: [{ rel: "canonical", href: siteUrl + path }],
  };
}

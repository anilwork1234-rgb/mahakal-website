import { MongoClient } from "mongodb";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import {
  defaultSettings,
  isOwner,
  type ContentPage,
  type SiteSettings,
} from "./content";
import { seedPages } from "./seed-content";

async function database() {
  const uri = process.env["MONGODB_URI"];
  if (!uri)
    throw new Error(
      "MongoDB is not connected. Add MONGODB_URI in your hosting settings to enable saving.",
    );
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 3,
  });
  await client.connect();
  return { client, db: client.db(process.env["MONGODB_DB"] || "mahakal") };
}
export async function requireOwner() {
  setResponseHeader("Cache-Control", "private, no-store");
  const { lovable } = await import("@/integrations/lovable.server");
  const session = await lovable.auth.getClientSession({
    request: getRequest(),
  });
  if (!session || !isOwner(session.user.id))
    throw new Error("Only the website owner can manage content.");
  return session;
}
export async function readSite(includeDrafts = false) {
  if (!process.env["MONGODB_URI"])
    return {
      pages: seedPages,
      settings: defaultSettings,
      connected: false,
      editedHome: false,
    };
  const { client, db } = await database();
  try {
    const stored = await db
      .collection<ContentPage>("pages")
      .find({}, { projection: { _id: 0 } })
      .toArray();
    const bySlug = new Map(seedPages.map((p) => [p.slug, p]));
    for (const p of stored) bySlug.set(p.slug, p);
    const pages = [...bySlug.values()].filter(
      (p) => includeDrafts || p.published,
    );
    const settings =
      (await db
        .collection<SiteSettings>("settings")
        .findOne({}, { projection: { _id: 0 } })) ?? defaultSettings;
    return {
      pages,
      settings,
      connected: true,
      editedHome: stored.some((p) => p.slug === "home"),
    };
  } finally {
    await client.close();
  }
}
export async function writePage(page: ContentPage) {
  const { client, db } = await database();
  try {
    await db
      .collection<ContentPage>("pages")
      .updateOne({ slug: page.slug }, { $set: page }, { upsert: true });
  } finally {
    await client.close();
  }
}
export async function writeSettings(settings: SiteSettings) {
  const { client, db } = await database();
  try {
    await db
      .collection<SiteSettings>("settings")
      .updateOne({}, { $set: settings }, { upsert: true });
  } finally {
    await client.close();
  }
}

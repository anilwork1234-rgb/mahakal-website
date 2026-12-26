import { MongoClient } from "mongodb";
import {
  defaultSettings,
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
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
type SignInAttempts = { _id: string; count: number; expiresAt: Date };

/** Counts a sign-in attempt and returns the total in the current 15-minute window. */
export async function countSignInAttempt(ip: string) {
  if (!process.env["MONGODB_URI"]) return 0;
  const { client, db } = await database();
  try {
    const attempts = db.collection<SignInAttempts>("signin_attempts");
    await attempts.deleteMany({ expiresAt: { $lte: new Date() } });
    const entry = await attempts.findOneAndUpdate(
      { _id: ip },
      {
        $inc: { count: 1 },
        $setOnInsert: { expiresAt: new Date(Date.now() + ATTEMPT_WINDOW_MS) },
      },
      { upsert: true, returnDocument: "after" },
    );
    return entry?.count ?? 1;
  } finally {
    await client.close();
  }
}
export async function clearSignInAttempts(ip: string) {
  if (!process.env["MONGODB_URI"]) return;
  const { client, db } = await database();
  try {
    await db
      .collection<SignInAttempts>("signin_attempts")
      .deleteOne({ _id: ip });
  } finally {
    await client.close();
  }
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

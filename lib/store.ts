import {
  createClient,
  type Client,
  type InStatement,
  type InValue,
} from "@libsql/client";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { seedProjects, type Project } from "./catalog";

export function hasStorage() {
  return (
    !process.env.VERCEL ||
    Boolean(process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN)
  );
}
let connection: Promise<Client> | undefined;
async function connect() {
  if (!hasStorage()) throw new Error("Hosted database is not configured.");
  let url = process.env.TURSO_DATABASE_URL;
  if (!url) {
    const dir = resolve(process.env.VISEN_DATA_DIR || "./data");
    mkdirSync(dir, { recursive: true });
    url = pathToFileURL(resolve(dir, "visen.sqlite")).href;
  } else if (!/^(libsql|https):\/\//.test(url)) {
    throw new Error("Use a secure libSQL database URL.");
  }
  const client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  const migrations: InStatement[] = [
    `CREATE TABLE IF NOT EXISTS projects (
      code TEXT PRIMARY KEY, title TEXT NOT NULL, sector TEXT NOT NULL, image TEXT NOT NULL,
      detail TEXT NOT NULL, description TEXT NOT NULL, phase TEXT NOT NULL, scale TEXT NOT NULL, published INTEGER NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, company TEXT, email TEXT NOT NULL, phone TEXT,
      scope TEXT NOT NULL, date TEXT NOT NULL, slot TEXT, brief TEXT, confirmed INTEGER NOT NULL DEFAULT 0
    )`,
    "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL)",
    ...seedProjects.map((p) => ({
      sql: "INSERT OR IGNORE INTO projects VALUES(?,?,?,?,?,?,?,?,?)",
      args: [
        p.code,
        p.title,
        p.sector,
        p.image,
        p.detail,
        p.description,
        p.phase,
        p.scale,
        1,
      ],
    })),
  ];
  try {
    await client.batch(migrations, "write");
    return client;
  } catch (error) {
    client.close();
    throw error;
  }
}
export async function query(sql: string, ...args: InValue[]) {
  connection ??= connect().catch((error) => {
    connection = undefined;
    throw error;
  });
  return (await connection).execute({ sql, args });
}
export async function listProjects(publicOnly = false) {
  if (publicOnly && !hasStorage()) return seedProjects;
  const result = await query(
    "SELECT * FROM projects" +
      (publicOnly ? " WHERE published = 1" : "") +
      " ORDER BY rowid",
  );
  return result.rows.map((row) => ({ ...row })) as unknown as Project[];
}
export interface Booking {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  scope: string;
  date: string;
  slot: string;
  brief: string;
  confirmed: number;
}
export async function listBookings() {
  const result = await query("SELECT * FROM bookings ORDER BY id DESC");
  return result.rows.map((row) => ({ ...row })) as unknown as Booking[];
}

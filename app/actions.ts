"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  randomBytes,
  randomUUID,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { hasStorage, query } from "@/lib/store";
import { services, sectors, slots, projectPhotos } from "@/lib/catalog";

const digest = (value: string) => createHash("sha256").update(value).digest();
const field = (form: FormData, key: string) =>
  String(form.get(key) ?? "").trim();
export async function bookConsultation(form: FormData) {
  if (!hasStorage())
    return "Please call the estimating desk to request a consultation.";
  const [name, company, email, phone, scope, date, slot, brief] = [
    "name",
    "company",
    "email",
    "phone",
    "scope",
    "date",
    "slot",
    "brief",
  ].map((k) => field(form, k));
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const parsed = new Date(date + "T12:00:00Z");
  if (
    !name ||
    name.length > 120 ||
    company.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !services.includes(scope) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date ||
    date < today ||
    (slot && !slots.includes(slot)) ||
    phone.length > 50 ||
    (slot && !phone) ||
    brief.length > 4000
  ) {
    return "Check the contact details, service, and preferred date.";
  }
  await query(
    "INSERT INTO bookings(name,company,email,phone,scope,date,slot,brief) VALUES(?,?,?,?,?,?,?,?)",
    name,
    company,
    email,
    phone,
    scope,
    date,
    slot,
    brief,
  );
  revalidatePath("/admin");
  return "";
}
export async function authenticated() {
  const token = (await cookies()).get("visen_session")?.value;
  return !!(
    hasStorage() &&
    process.env.VISEN_ADMIN_PASSWORD &&
    token &&
    (
      await query(
        "SELECT 1 FROM sessions WHERE token=? AND expires>?",
        digest(token).toString("hex"),
        Date.now(),
      )
    ).rows.length
  );
}
export async function login(form: FormData) {
  const password = process.env.VISEN_ADMIN_PASSWORD;
  if (
    !hasStorage() ||
    !password ||
    !timingSafeEqual(digest(field(form, "password")), digest(password))
  )
    return "Incorrect password.";
  const token = randomBytes(32).toString("hex");
  await query("DELETE FROM sessions WHERE expires <= ?", Date.now());
  await query(
    "INSERT INTO sessions VALUES(?,?)",
    digest(token).toString("hex"),
    Date.now() + 8 * 3600000,
  );
  (await cookies()).set("visen_session", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 28800,
    path: "/",
  });
  revalidatePath("/admin");
  return "";
}
export async function logout() {
  const jar = await cookies();
  const token = jar.get("visen_session")?.value;
  if (token)
    await query(
      "DELETE FROM sessions WHERE token=?",
      digest(token).toString("hex"),
    );
  jar.delete("visen_session");
  revalidatePath("/admin");
}
export async function manage(form: FormData) {
  if (!(await authenticated())) return "Sign in to manage the site.";
  const action = field(form, "action");
  if (action === "publish" || action === "edit") {
    const title = field(form, "title"),
      sector = field(form, "sector"),
      scale = field(form, "scale");
    if (
      !title ||
      title.length > 120 ||
      !sectors.includes(sector) ||
      !scale ||
      scale.length > 50
    )
      return "Enter a title, sector, and scale.";
    const choice = field(form, "image");
    const image = action === "edit" && choice === "retain" ? null : choice,
      description = field(form, "description"),
      phase = field(form, "phase") || "In Progress";
    if (
      (image && !projectPhotos.some((photo) => photo.image === image)) ||
      description.length > 1600 ||
      !["In Progress", "Completed"].includes(phase)
    )
      return "Check the project details.";
    if (action === "edit") {
      const result = await query(
        "UPDATE projects SET title=?, sector=?, image=COALESCE(?, image), description=?, phase=?, scale=? WHERE code=?",
        title,
        sector,
        image,
        description,
        phase,
        scale,
        field(form, "code"),
      );
      if (!result.rowsAffected) return "This project is no longer available.";
    } else {
      const code =
        "VC-" +
        new Date().getFullYear() +
        "-" +
        randomUUID().slice(0, 8).toUpperCase();
      await query(
        "INSERT INTO projects VALUES(?,?,?,?,?,?,?,?,1)",
        code,
        title,
        sector,
        image,
        "",
        description,
        phase,
        scale,
      );
    }
  } else if (action === "visibility") {
    await query(
      "UPDATE projects SET published=? WHERE code=?",
      field(form, "published") === "1" ? 1 : 0,
      field(form, "code"),
    );
  } else if (action === "confirm") {
    await query(
      "UPDATE bookings SET confirmed=1 WHERE id=?",
      field(form, "id"),
    );
  } else return "Unknown action.";
  for (const path of ["/", "/our-projects", "/admin"]) revalidatePath(path);
  return "";
}

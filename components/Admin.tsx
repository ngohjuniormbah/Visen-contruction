"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Plus, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";
import { login, logout, manage } from "@/app/actions";
import { services, sectors, projectPhotos, type Project } from "@/lib/catalog";
import type { Booking } from "@/lib/store";
type Props = {
  mode: "login" | "live";
  projects: Project[];
  bookings: Booking[];
};
const tabs = [
  "Projects Portfolio",
  "Consultation Bookings",
  "Service Offerings",
];
export default function Admin({ mode, projects, bookings }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState(tabs[0]),
    [adding, setAdding] = useState(false),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [query, setQuery] = useState("");
  const matches = (values: string[]) =>
    values.join(" ").toLowerCase().includes(query.trim().toLowerCase());
  async function submit(data: FormData) {
    setMessage("");
    setBusy(true);
    try {
      if (mode === "login") {
        const error = await login(data);
        if (error) setMessage(error);
        else router.refresh();
        return;
      }
      const error = await manage(data);
      if (error) {
        setMessage(error);
        return;
      }
      router.refresh();
      setAdding(false);
    } catch {
      setMessage("The change could not be saved. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <header className="border-b border-light-outline-variant bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 font-title font-semibold"
          >
            <Logo />
            ADMIN
            <span className="hidden sm:inline font-mono text-mono-md">
              / SITE MANAGEMENT
            </span>
          </Link>
          <div className="flex flex-wrap gap-2">
            <Link className="pill flex items-center gap-2" href="/">
              <ExternalLink size={15} />
              View Public Site
            </Link>
            {mode !== "login" && (
              <button
                className="primary"
                onClick={() => {
                  setEditing(null);
                  setAdding(true);
                  setTab(tabs[0]);
                }}
              >
                <Plus size={17} />
                Add Project
              </button>
            )}
            {mode === "live" && (
              <form action={logout}>
                <button className="pill">Sign out</button>
              </form>
            )}
          </div>
        </div>
      </header>
      <main className="admin-workspace max-w-7xl mx-auto px-6 lg:px-8 py-10 space-y-8">
        <header className="workspace-banner">
          <div>
            <p className="eyeline">Visen Construction</p>
            <h1>
              {mode === "live" ? "Site management" : "Administrator access"}
            </h1>
            <p>
              {mode === "live"
                ? "Manage the project portfolio and review consultation requests."
                : "Sign in to manage projects and bookings."}
            </p>
          </div>
        </header>
        {message && (
          <p role="alert" className="text-light-error">
            {message}
          </p>
        )}
        {mode === "login" ? (
          <form
            className="card p-6 max-w-md mx-auto space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              void submit(new FormData(e.currentTarget));
            }}
          >
            <h2 className="font-title text-headline-md">
              Administrator sign-in
            </h2>
            <label className="field">
              Password
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
              />
            </label>
            <button disabled={busy} className="primary">
              Sign in
            </button>
          </form>
        ) : (
          <>
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                [
                  "Published Projects",
                  projects.filter((p) => p.published).length,
                ],
                [
                  "Pending Bookings",
                  bookings.filter((b) => !b.confirmed).length,
                ],
                ["Active Services", services.length],
                [
                  "Confirmed Bookings",
                  bookings.filter((b) => b.confirmed).length,
                ],
              ].map(([label, value]) => (
                <div key={label} className="card p-5">
                  <p className="uppercase font-label text-label-sm">{label}</p>
                  <strong className="font-headline text-headline-lg">
                    {value}
                  </strong>
                </div>
              ))}
            </section>
            <div className="flex flex-wrap gap-2 border-b border-light-outline-variant pb-4">
              {tabs.map((t) => (
                <button
                  className="pill"
                  key={t}
                  aria-pressed={t === tab}
                  onClick={() => {
                    setQuery("");
                    setTab(t);
                    setAdding(false);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            {tab !== tabs[2] && (
              <label className="field max-w-sm">
                {tab === tabs[0] ? "Search projects" : "Search consultations"}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    tab === tabs[0]
                      ? "Project title, code, or sector"
                      : "Client, email, or service"
                  }
                />
              </label>
            )}
            {adding && (
              <section className="card p-6 space-y-4 enter">
                <div className="flex justify-between">
                  <h2 className="font-title text-title-lg">
                    {editing ? "Edit project" : "Publish New Project"}
                  </h2>
                  <button
                    onClick={() => setAdding(false)}
                    aria-label="Close form"
                  >
                    ✕
                  </button>
                </div>
                <form
                  key={editing?.code || "new"}
                  className="grid gap-4 md:grid-cols-4 items-end"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void submit(new FormData(e.currentTarget));
                  }}
                >
                  <input
                    type="hidden"
                    name="action"
                    value={editing ? "edit" : "publish"}
                  />
                  {editing && (
                    <input type="hidden" name="code" value={editing.code} />
                  )}
                  <label className="field">
                    Project Title
                    <input
                      name="title"
                      defaultValue={editing?.title}
                      placeholder="Cedar Ridge Medical"
                      maxLength={120}
                      required
                    />
                  </label>
                  <label className="field">
                    Sector
                    <select name="sector" defaultValue={editing?.sector}>
                      {sectors.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    Square Footage
                    <input
                      name="scale"
                      defaultValue={editing?.scale}
                      placeholder="64,000 SQ FT"
                      maxLength={50}
                      required
                    />
                  </label>
                  <label className="field">
                    Construction phase
                    <select
                      name="phase"
                      defaultValue={editing?.phase || "In Progress"}
                    >
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </label>
                  <label className="field md:col-span-2">
                    Project photograph
                    <select
                      name="image"
                      defaultValue={
                        editing?.image &&
                        !projectPhotos.some(
                          (photo) => photo.image === editing.image,
                        )
                          ? "retain"
                          : editing?.image || ""
                      }
                    >
                      {editing?.image &&
                        !projectPhotos.some(
                          (photo) => photo.image === editing.image,
                        ) && (
                          <option value="retain">
                            Keep existing homepage photo
                          </option>
                        )}
                      <option value="">No photograph</option>
                      {projectPhotos.map((photo) => (
                        <option key={photo.image} value={photo.image}>
                          {photo.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="field md:col-span-4">
                    Project description
                    <textarea
                      name="description"
                      maxLength={1600}
                      rows={3}
                      defaultValue={editing?.description}
                    />
                  </label>
                  <button disabled={busy} className="primary">
                    {editing ? "Save changes" : "Publish Project"}
                  </button>
                </form>
              </section>
            )}
            {tab === tabs[0] && (
              <div className="card overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {[
                        "Code",
                        "Project Title",
                        "Sector",
                        "Scale",
                        "Status",
                        "Action",
                      ].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {!projects.some((p) =>
                      matches([p.code, p.title, p.sector]),
                    ) && (
                      <tr>
                        <td colSpan={6}>No matching projects.</td>
                      </tr>
                    )}
                    {projects
                      .filter((p) => matches([p.code, p.title, p.sector]))
                      .map((p) => (
                        <tr key={p.code}>
                          <td className="font-mono">{p.code}</td>
                          <td>{p.title}</td>
                          <td>{p.sector}</td>
                          <td>{p.scale.split(" · ")[0]}</td>
                          <td>
                            <span
                              className={
                                p.published ? "badge" : "badge pending"
                              }
                            >
                              {p.published ? "Published" : "Draft"}
                            </span>
                          </td>
                          <td>
                            <button
                              className="table-action mr-4"
                              onClick={() => {
                                setEditing(p);
                                setAdding(true);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              className="table-action"
                              disabled={busy}
                              onClick={() => {
                                const data = new FormData();
                                data.set("action", "visibility");
                                data.set("code", p.code);
                                data.set("published", p.published ? "0" : "1");
                                void submit(data);
                              }}
                            >
                              Toggle Status
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
            {tab === tabs[1] && (
              <section className="card overflow-x-auto">
                {bookings.length ? (
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Client",
                          "Scope",
                          "Requested Slot",
                          "Status",
                          "Action",
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {!bookings.some((b) =>
                        matches([b.name, b.company, b.email, b.scope]),
                      ) && (
                        <tr>
                          <td colSpan={5}>No matching consultations.</td>
                        </tr>
                      )}
                      {bookings
                        .filter((b) =>
                          matches([b.name, b.company, b.email, b.scope]),
                        )
                        .map((b) => (
                          <tr key={b.id}>
                            <td>
                              <strong>{b.name}</strong>
                              <div>{b.company}</div>
                              <a href={"mailto:" + b.email}>{b.email}</a>
                              <div>{b.phone}</div>
                            </td>
                            <td>
                              {b.scope}
                              <div className="text-body-md">{b.brief}</div>
                            </td>
                            <td>
                              {b.date} · {b.slot || "Time to arrange"}
                            </td>
                            <td>
                              {b.confirmed ? "Confirmed" : "Pending review"}
                            </td>
                            <td>
                              {!b.confirmed && (
                                <button
                                  className="table-action"
                                  disabled={busy}
                                  onClick={() => {
                                    const data = new FormData();
                                    data.set("action", "confirm");
                                    data.set("id", String(b.id));
                                    void submit(data);
                                  }}
                                >
                                  Confirm
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="p-6">No consultation bookings to show.</p>
                )}
              </section>
            )}
            {tab === tabs[2] && (
              <section className="card divide-y">
                {services.map((s, i) => (
                  <div key={s} className="p-5 flex items-center gap-4">
                    <span className="font-mono text-mono-md">SVC-0{i + 1}</span>
                    <strong className="font-label">{s}</strong>
                    <span className="badge ml-auto">Visible</span>
                  </div>
                ))}
              </section>
            )}
          </>
        )}
      </main>
    </>
  );
}

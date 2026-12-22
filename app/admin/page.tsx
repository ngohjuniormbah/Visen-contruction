import Admin from "@/components/Admin";
import { authenticated } from "@/app/actions";
import { hasStorage, listProjects, listBookings } from "@/lib/store";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Site Management",
  robots: { index: false, follow: false },
};
export default async function AdminPage() {
  if (!hasStorage() || !process.env.VISEN_ADMIN_PASSWORD) notFound();
  const live = await authenticated();
  return (
    <Admin
      mode={live ? "live" : "login"}
      projects={live ? await listProjects() : []}
      bookings={live ? await listBookings() : []}
    />
  );
}

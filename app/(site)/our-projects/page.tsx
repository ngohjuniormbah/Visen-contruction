import Portfolio from "@/components/Portfolio";
import { listProjects } from "@/lib/store";
export const metadata = { title: "Our Projects" };
export const dynamic = "force-dynamic";
export default async function Projects() {
  return <Portfolio projects={await listProjects(true)} />;
}

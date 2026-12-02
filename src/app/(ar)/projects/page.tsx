import ProjectsPage from "@/views/ProjectsPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("ar", "/projects/", dict("ar").projects.title);

export default function Page() {
  return <ProjectsPage locale="ar" />;
}

import AboutPage from "@/views/AboutPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("ar", "/about/", dict("ar").about.title);

export default function Page() {
  return <AboutPage locale="ar" />;
}

import AboutPage from "@/views/AboutPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/about/", dict("en").about.title);

export default function Page() {
  return <AboutPage locale="en" />;
}

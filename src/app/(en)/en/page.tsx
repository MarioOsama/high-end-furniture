import HomePage from "@/views/HomePage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/", dict("en").home.title);

export default function Page() {
  return <HomePage locale="en" />;
}

import ContactPage from "@/views/ContactPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/contact/", dict("en").contact.title);

export default function Page() {
  return <ContactPage locale="en" />;
}

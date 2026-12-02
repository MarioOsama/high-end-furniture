import ContactPage from "@/views/ContactPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("ar", "/contact/", dict("ar").contact.title);

export default function Page() {
  return <ContactPage locale="ar" />;
}

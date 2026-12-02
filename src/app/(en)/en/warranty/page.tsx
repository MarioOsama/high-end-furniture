import WarrantyPage from "@/views/WarrantyPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/warranty/", dict("en").warranty.title);

export default function Page() {
  return <WarrantyPage locale="en" />;
}

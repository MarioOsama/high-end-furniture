import ProductsPage from "@/views/ProductsPage";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/products/", dict("en").products.title);

export default function Page() {
  return <ProductsPage locale="en" />;
}

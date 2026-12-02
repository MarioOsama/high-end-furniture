import { notFound } from "next/navigation";
import ProductPage from "@/views/ProductPage";
import { getProduct, pick, products } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return products().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  return p ? pageMeta("ar", `/products/${p.slug}/`, pick(p, "name", "ar")) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return <ProductPage locale="ar" product={product} />;
}

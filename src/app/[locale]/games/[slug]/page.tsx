import ZoProductDetail, { productMetadata } from "@/components/ZoProductDetail";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params; return productMetadata(locale, slug);
}
export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  return <ZoProductDetail locale={locale} slug={slug} type="GAME" />;
}

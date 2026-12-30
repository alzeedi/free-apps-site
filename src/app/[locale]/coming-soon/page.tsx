import ZoCatalogPage from "@/components/ZoCatalogPage";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ZoCatalogPage locale={locale} kind="coming-soon" />;
}

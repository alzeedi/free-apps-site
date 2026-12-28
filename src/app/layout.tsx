import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Freezo Offers — تطبيقات وألعاب مدفوعة مجانية مؤقتًا",
  description: "رصد يومي 8:00 صباحًا بتوقيت عُمان للتطبيقات والألعاب المدفوعة التي أصبحت مجانية لفترة محدودة، بروابط المتاجر الرسمية فقط.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}

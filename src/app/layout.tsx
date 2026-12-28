import "./globals.css";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Freezo Offers — تطبيقات وألعاب مدفوعة مجانية مؤقتًا",
  description: "رصد يومي 8:00 صباحًا بتوقيت عُمان للتطبيقات والألعاب المدفوعة التي أصبحت مجانية لفترة محدودة، بروابط المتاجر الرسمية فقط.",
};
export const viewport: Viewport = { themeColor: "#0B0F19" };

// داكن افتراضيًا؛ يُطبَّق اختيار المستخدم قبل أول رسم حتى لا يومض.
const themeInit = `try{var t=localStorage.getItem("freezo-theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-theme="dark" className={arabic.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
      </body>
    </html>
  );
}

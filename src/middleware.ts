import { NextResponse, type NextRequest } from "next/server";
// 1) حماية أولية: dashboard/admin بلا جلسة -> تسجيل الدخول (فحص الدور خادميًا أيضًا).
// 2) CSRF: أي طلب API مُغيِّر (غير GET/HEAD/OPTIONS) من أصل مختلف يُرفض،
//    عدا Cron المحمي بـ Bearer CRON_SECRET. يكمل SameSite=Lax في كوكي الجلسة.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // الجذر -> العربية دائمًا (إصلاح 404 عند فتح offers.goldenzo.com بلا /ar)
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/ar", req.url), 307);
  }
  if (pathname.startsWith("/api/")) {
    const mutating = !["GET", "HEAD", "OPTIONS"].includes(req.method);
    if (mutating && !pathname.startsWith("/api/cron/")) {
      const origin = req.headers.get("origin");
      const host = req.headers.get("host");
      let originHost: string | null = null;
      try { originHost = origin ? new URL(origin).host : null; } catch { originHost = "invalid"; }
      const crossSite = req.headers.get("sec-fetch-site") === "cross-site";
      if ((originHost && host && originHost !== host) || (!origin && crossSite)) {
        return NextResponse.json({ error: "csrf" }, { status: 403 });
      }
    }
    return NextResponse.next();
  }
  const m = pathname.match(/^\/(ar|en)\/(dashboard|admin)(\/|$)/);
  if (m && !req.cookies.get("fz_session")) {
    return NextResponse.redirect(new URL(`/${m[1]}/auth/login`, req.url));
  }
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next|favicon.ico|sw.js|manifest.webmanifest).*)"] };

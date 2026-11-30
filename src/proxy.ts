import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";

// The "receptionist": runs on the server BEFORE any page is rendered.
// See docs/decisions/001-i18n.md for the reasoning behind this design.

function detectLocale(request: NextRequest): Locale {
  // 1. Did the visitor choose a language before? (cookie)
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  // 2. Browser language. The header looks like "pt-BR,pt;q=0.9,en;q=0.8".
  // Split by comma, drop the ";q=..." weight and keep the first two letters.
  // Browsers already send languages in order of preference.
  const header = request.headers.get("accept-language") ?? "";
  const fromBrowser = header
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase())
    .find(isLocale);
  if (fromBrowser) return fromBrowser;

  // 3. Nothing matched: fall back to English.
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The URL already starts with a locale (/en, /es/...): let it through
  // and remember that locale in a cookie (1 year) for the next visit.
  // This way, clicking "ES" saves the choice without any browser-side code.
  const firstSegment = pathname.split("/")[1];
  if (isLocale(firstSegment)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  // Otherwise redirect: "/" becomes "/pt", "/projects" becomes "/pt/projects".
  const locale = detectLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals (_next), API routes and any file with an
  // extension (favicon.ico, images, cv.pdf...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

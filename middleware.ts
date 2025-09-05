import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// OPTIONAL: keep for future if you want to gate everything behind / (this page)
export function middleware(req: NextRequest) {
  // If you later add more routes and want to temporarily keep "coming soon",
  // set env COMING_SOON=1 and redirect all to '/'
  if (process.env.COMING_SOON !== "1") return NextResponse.next();
  const { pathname } = req.nextUrl;
  const allowed = ["/", "/_next", "/favicon", "/api/health"].some(p => pathname.startsWith(p));
  if (allowed) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!_next/image).*)"] };

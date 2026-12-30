import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // --- 1. PROTEKSI HALAMAN ADMIN ---
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    // Cek cookie sesi Supabase (sb-...-auth-token)
    const hasSupabaseSession = request.cookies
      .getAll()
      .some((cookie) => cookie.name.includes("-auth-token"));

    if (!hasSupabaseSession) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // --- 2. PROTEKSI HALAMAN PENGHUNI ---
  if (pathname.startsWith("/penghuni") && pathname !== "/penghuni/login") {
    // Sesuaikan nama cookie jika kamu menyimpannya di cookie saat login penghuni
    const penghuniSession = request.cookies.get("rga_penghuni_session")?.value;

    if (!penghuniSession) {
      return NextResponse.redirect(new URL("/penghuni/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/penghuni/:path*"],
};
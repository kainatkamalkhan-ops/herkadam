import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import { isAdminRequestAuthenticated } from "@/lib/admin-auth"
import { SITE_LAUNCHING_SOON } from "@/lib/site-launch"

function isLaunchPublicAsset(pathname: string): boolean {
  return (
    pathname === "/robots.txt" ||
    pathname.startsWith("/brand/") ||
    pathname.startsWith("/her-kadam-logo") ||
    /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(pathname)
  )
}

/** Send apex → www once DNS for herkadam.com points at Vercel (same TLS cert as www). */
export async function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.replace(/:\d+$/, "") ?? ""
  if (host === "herkadam.com") {
    const url = request.nextUrl.clone()
    url.hostname = "www.herkadam.com"
    url.protocol = "https:"
    return NextResponse.redirect(url, 308)
  }

  const { pathname } = request.nextUrl

  if (SITE_LAUNCHING_SOON) {
    const allowed =
      pathname === "/" ||
      isLaunchPublicAsset(pathname) ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/api")
    if (!allowed) {
      const home = request.nextUrl.clone()
      home.pathname = "/"
      home.search = ""
      const redirect = NextResponse.redirect(home)
      redirect.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive")
      return redirect
    }
  }

  const isAdminPage =
    pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")
  const isAdminApi =
    pathname.startsWith("/api/admin") && !pathname.startsWith("/api/admin/login")

  if ((isAdminPage || isAdminApi) && !(await isAdminRequestAuthenticated(request))) {
    if (isAdminApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = "/admin/login"
    loginUrl.searchParams.set("next", pathname)
    return NextResponse.redirect(loginUrl)
  }

  const response = NextResponse.next()
  if (SITE_LAUNCHING_SOON) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive")
  }
  return response
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|favicon\\.png|icon\\.png|apple-touch-icon\\.png|scripts/).*)",
  ],
}
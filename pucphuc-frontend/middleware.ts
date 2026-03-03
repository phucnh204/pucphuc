import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Các route public không cần auth
  const publicPaths = [
    "/", 
    "/login", 
    "/products", 
    "/product", 
    "/category"
  ];
  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Các route private cần token
  const token = req.cookies.get("access_token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  let role = "";
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());
    role = payload.role;
  } catch (e) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Chỉ admin mới vào /admin
  if (pathname.startsWith("/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/403", req.url));
  }

  // Chỉ staff mới vào /staff
  if (pathname.startsWith("/staff") && role !== "staff") {
    return NextResponse.redirect(new URL("/403", req.url));
  }

  // Admin/Staff mới vào các route quản lý khác
  const adminStaffOnlyPaths = ["/category", "/products", "/profile", "/customer"];
  if (
    adminStaffOnlyPaths.some((path) => pathname.startsWith(path)) &&
    !(role === "admin" || role === "staff")
  ) {
    return NextResponse.redirect(new URL("/403", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*", 
    "/staff/:path*", 
    "/category/:path*", 
    "/products/:path*", 
    "/product/:path*", 
    "/profile/:path*", 
    "/customer/:path*"
  ],
};

// middleware.ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Initialize response
  const response = NextResponse.next();

  // Create Supabase server client with cookie support
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Get current user from Supabase auth
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Paths for protected user routes
  const userProtectedRoutes = [
    "/checkout",
    "/cart",
    "/orders",
    "/profile",
  ];

  // Paths for admin-only routes
  const adminProtectedRoutes = [
    "/admin",
    "/admin/dashboard",
    "/admin/users",
    "/admin/orders",
    "/admin/products",
    "/admin/categories",
    "/admin/products/add",
    "/admin/categories/add",
    "/admin/categories/edit",
    "/admin/products/edit",
    "/admin/orders/edit",
  ];

  const pathname = request.nextUrl.pathname;

  // ---------- Redirect unauthenticated users ----------
  if (!user) {
    // Redirect if trying to access user-protected routes
    if (
      userProtectedRoutes.some((route) =>
        pathname.startsWith(route)
      ) ||
      adminProtectedRoutes.some((route) =>
        pathname.startsWith(route)
      )
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/sign-in";
      return NextResponse.redirect(url);
    }
  }

  // ---------- Admin role check ----------
  if (user && adminProtectedRoutes.some((route) => pathname.startsWith(route))) {
    // Fetch role from profile table
    const { data: profile } = await supabase
      .from("profile")
      .select("role")
      .eq("id", user.id)
      .single();

    const role = profile?.role ?? null;

    // If not admin, redirect to home
    if (role !== "admin") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  // ---------- Everything else passes ----------
  return response;
}

// Middleware matcher
export const config = {
  matcher: [
    "/checkout/:path*",
    "/cart/:path*",
    "/orders/:path*",
    "/profile/:path*",
    "/admin/:path*",
  ],
};

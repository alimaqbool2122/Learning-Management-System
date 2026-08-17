import { NextResponse } from "next/server";
import ROUTES from "@/constants/routes";

// All protected.
const PROTECTED_PREFIXES = [
  ROUTES.DASHBOARD,
  ROUTES.STUDENT_COURSE,
  ROUTES.STUDENT_INSTRUCTORS,
  ROUTES.STUDENT_MESSAGE,
  ROUTES.STUDENT_PURCHASE_HISTORY,
  "/watch-course",
  "/student-settings",
  ROUTES.WISHLIST,
  ROUTES.GIFT_COURSE,
  ROUTES.SHOPPING_CART,
  ROUTES.CHECKOUT,
  ROUTES.CHECKOUT_SUCCESS,
];

const AUTH_ONLY_ROUTES = [ROUTES.SIGN_IN, ROUTES.SIGN_UP];

export function proxy(req) {
  const { pathname } = req.nextUrl;
  const authToken = req.cookies.get("TOKEN")?.value;

  // 1. Protected routes: If not logged in, redirect to sign-in
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );
  if (isProtected && !authToken) {
    const loginUrl = new URL(ROUTES.SIGN_IN, req.url);
    loginUrl.searchParams.set("next", pathname);
    loginUrl.searchParams.set("auth_required", "true");
    return NextResponse.redirect(loginUrl);
  }

  // 2. Auth-only routes: If already logged in, redirect to home
  if (
    authToken &&
    AUTH_ONLY_ROUTES.some((route) => pathname.startsWith(route))
  ) {
    return NextResponse.redirect(new URL(ROUTES.HOME, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

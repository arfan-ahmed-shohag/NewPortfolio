import { NextResponse, type NextProxy } from "next/server";

/**
 * Sends a visitor without a session to the login page before anything renders.
 * Only a shortcut: the API checks the token on every request. Form posts pass,
 * so an ended session shows up as a message and the typed text stays.
 */
export const proxy: NextProxy = (request) => {
  const signedIn = request.cookies.has("dashboard_session");
  if (request.method === "GET" && !signedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
};

export const config = {
  matcher: ["/((?!login|_next/|favicon.ico|icon.svg).*)"],
};

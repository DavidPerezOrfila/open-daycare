import { NextResponse, type NextRequest } from "next/server";
import { getChildSlugs } from "@/app/_data";

function notFound(request: NextRequest) {
  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status: 404,
  });
}

export function proxy(request: NextRequest) {
  let slug: string;
  try {
    slug = decodeURIComponent(request.nextUrl.pathname.slice("/kids/".length));
  } catch {
    return notFound(request);
  }

  if (!getChildSlugs().includes(slug)) {
    return notFound(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/kids/:slug",
};

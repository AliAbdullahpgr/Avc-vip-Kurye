import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { SITE } from "@/lib/site";

const CANONICAL_HOST = new URL(SITE.baseUrl).hostname;
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

export function proxy(request: NextRequest) {
  const hostHeader = request.headers.get("host") ?? request.nextUrl.host;
  const hostname = hostHeader.split(":")[0];
  const url = request.nextUrl.clone();
  const forwardedProto = request.headers.get("x-forwarded-proto");

  if (LOCAL_HOSTS.has(hostname)) {
    return NextResponse.next();
  }

  let shouldRedirect = false;

  if (hostname === `www.${CANONICAL_HOST}`) {
    url.hostname = CANONICAL_HOST;
    shouldRedirect = true;
  }

  if (forwardedProto === "http") {
    url.protocol = "https";
    shouldRedirect = true;
  }

  return shouldRedirect ? NextResponse.redirect(url, 308) : NextResponse.next();
}

export const config = {
  matcher: ["/", "/moto-kurye", "/acil-kurye", "/kurumsal-kurye", "/hizmet-bolgeleri", "/iletisim"],
};

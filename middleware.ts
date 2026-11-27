import { NextRequest, NextResponse } from "next/server";
import { isAuthorized, unauthorized } from "@/lib/auth";

export function middleware(req: NextRequest) {
  return isAuthorized(req.headers.get("authorization")) ? NextResponse.next() : unauthorized();
}
export const config = { matcher: ["/admin", "/admin/:path*"] };

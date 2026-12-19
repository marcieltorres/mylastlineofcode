import { toNextJsHandler } from "better-auth/next-js";

import { getAuth } from "@/auth/server";

// Resolve the auth instance per request, not at import time, so builds work without secrets.
export function GET(request: Request) {
  return toNextJsHandler(getAuth()).GET(request);
}

export function POST(request: Request) {
  return toNextJsHandler(getAuth()).POST(request);
}

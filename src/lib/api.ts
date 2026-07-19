import { NextResponse } from "next/server";

/** Standard JSON error response used across API routes. */
export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/** Logs an unexpected error and returns a normalized 500 response. */
export function handleUnexpectedError(context: string, error: unknown) {
  console.error(`[api:${context}]`, error);
  return NextResponse.json(
    { error: "Une erreur interne est survenue." },
    { status: 500 }
  );
}

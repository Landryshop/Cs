import { NextResponse } from "next/server";

/** Thrown when request payload validation fails; mapped to a 400 response. */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

/** Standard JSON error response used across API routes. */
export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/**
 * Maps a thrown error to a normalized response: validation issues become 400,
 * anything unexpected is logged and returned as a generic 500.
 */
export function handleUnexpectedError(context: string, error: unknown) {
  if (error instanceof ValidationError) {
    return apiError(error.message, 400);
  }
  console.error(`[api:${context}]`, error);
  return NextResponse.json(
    { error: "Une erreur interne est survenue." },
    { status: 500 }
  );
}

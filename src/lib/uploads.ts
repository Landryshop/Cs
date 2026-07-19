import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { ValidationError } from "./api";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_BYTES = 2 * 1024 * 1024; // 2 MB

const EXTENSIONS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
  "image/x-icon": "ico",
  "image/vnd.microsoft.icon": "ico",
};

/**
 * Persists an uploaded image under `public/uploads` and returns its public URL.
 * Throws ValidationError for unsupported types or oversized files.
 *
 * Note: writes to the local filesystem — suitable for a Node server. On a
 * read-only/serverless host, swap this for an object-storage backend (S3, etc.).
 */
export async function saveImageFile(file: File): Promise<string> {
  const ext = EXTENSIONS[file.type];
  if (!ext) {
    throw new ValidationError(
      "Format d'image non supporté (PNG, JPEG, WEBP, GIF, SVG ou ICO)."
    );
  }
  if (file.size > MAX_BYTES) {
    throw new ValidationError("L'image ne doit pas dépasser 2 Mo.");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  const filename = `${randomUUID()}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(UPLOAD_DIR, filename), buffer);
  return `/uploads/${filename}`;
}

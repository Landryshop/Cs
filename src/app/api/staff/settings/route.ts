import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { apiError, handleUnexpectedError, ValidationError } from "@/lib/api";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";
import { saveImageFile } from "@/lib/uploads";
import {
  IMAGE_SETTING_KEYS,
  TEXT_SETTING_KEYS,
  saveSiteSettings,
} from "@/lib/settings";

export const runtime = "nodejs";

const MAX_TEXT_LENGTH = 2000;

export async function POST(req: Request) {
  try {
    const session = await requireAdmin();
    if (!session) return apiError("Réservé aux administrateurs.", 403);

    const form = await req.formData();
    const values: Record<string, string> = {};

    // Text settings.
    for (const key of TEXT_SETTING_KEYS) {
      const raw = form.get(key);
      if (raw === null) continue;
      if (typeof raw !== "string") {
        throw new ValidationError(`Champ invalide : ${key}.`);
      }
      const value = raw.trim();
      if (value.length > MAX_TEXT_LENGTH) {
        throw new ValidationError(`Champ trop long : ${key}.`);
      }
      values[key] = value;
    }

    // Image uploads (optional).
    const logo = form.get("logoFile");
    if (logo instanceof File && logo.size > 0) {
      values[IMAGE_SETTING_KEYS.logo] = await saveImageFile(logo);
    }
    const favicon = form.get("faviconFile");
    if (favicon instanceof File && favicon.size > 0) {
      values[IMAGE_SETTING_KEYS.favicon] = await saveImageFile(favicon);
    }

    await saveSiteSettings(values);

    await logAudit("settings.update", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { keys: Object.keys(values) },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("staff/settings:POST", error);
  }
}

import { prisma } from "./prisma";
import { site } from "./site";

/**
 * Merged site settings: static defaults from `lib/site` overridden by the
 * editable values stored in the `SiteSetting` table (admin space).
 * The returned object is a plain, serializable value safe to pass to
 * client components.
 */
export type SiteSettings = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  socials: {
    facebook: string;
    linkedin: string;
    instagram: string;
    youtube: string;
    tiktok: string;
  };
  logoUrl: string | null;
  faviconUrl: string | null;
  banner: {
    enabled: boolean;
    text: string | null;
    linkUrl: string | null;
  };
};

/** Flat DB keys for the editable text settings (excludes uploaded images). */
export const TEXT_SETTING_KEYS = [
  "site.name",
  "site.legalName",
  "site.tagline",
  "site.description",
  "site.address",
  "site.phone",
  "site.email",
  "site.website",
  "social.facebook",
  "social.linkedin",
  "social.instagram",
  "social.youtube",
  "social.tiktok",
  "banner.text",
  "banner.link",
  "banner.enabled",
] as const;

export const IMAGE_SETTING_KEYS = {
  logo: "logo.url",
  favicon: "favicon.url",
} as const;

export async function getSiteSettings(): Promise<SiteSettings> {
  const rows = await prisma.siteSetting.findMany();
  const map = new Map(rows.map((r) => [r.key, r.value]));
  const g = (k: string) => map.get(k);

  return {
    name: g("site.name") ?? site.name,
    legalName: g("site.legalName") ?? site.legalName,
    tagline: g("site.tagline") ?? site.tagline,
    description: g("site.description") ?? site.description,
    address: g("site.address") ?? site.address,
    phone: g("site.phone") ?? site.phone,
    email: g("site.email") ?? site.email,
    website: g("site.website") ?? site.website,
    socials: {
      facebook: g("social.facebook") ?? site.socials.facebook,
      linkedin: g("social.linkedin") ?? site.socials.linkedin,
      instagram: g("social.instagram") ?? site.socials.instagram,
      youtube: g("social.youtube") ?? site.socials.youtube,
      tiktok: g("social.tiktok") ?? site.socials.tiktok,
    },
    logoUrl: g("logo.url") ?? null,
    faviconUrl: g("favicon.url") ?? null,
    banner: {
      enabled: g("banner.enabled") === "true",
      text: g("banner.text") ?? null,
      linkUrl: g("banner.link") ?? null,
    },
  };
}

/** Upsert a batch of key/value settings in a single transaction. */
export async function saveSiteSettings(
  values: Record<string, string>
): Promise<void> {
  const entries = Object.entries(values);
  if (entries.length === 0) return;
  await prisma.$transaction(
    entries.map(([key, value]) =>
      prisma.siteSetting.upsert({
        where: { key },
        create: { key, value },
        update: { value },
      })
    )
  );
}

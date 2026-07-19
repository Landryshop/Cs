import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";
import { DashHeader } from "@/components/dashboard/ui";
import { SettingsForm } from "@/components/dashboard/settings-form";

export default async function SiteSettingsPage() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") redirect("/espace-staff");

  const s = await getSiteSettings();

  const initial: Record<string, string> = {
    "site.name": s.name,
    "site.legalName": s.legalName,
    "site.tagline": s.tagline,
    "site.description": s.description,
    "site.address": s.address,
    "site.phone": s.phone,
    "site.email": s.email,
    "site.website": s.website,
    "social.facebook": s.socials.facebook,
    "social.linkedin": s.socials.linkedin,
    "social.instagram": s.socials.instagram,
    "social.youtube": s.socials.youtube,
    "social.tiktok": s.socials.tiktok,
    "banner.text": s.banner.text ?? "",
    "banner.link": s.banner.linkUrl ?? "",
  };

  return (
    <>
      <DashHeader
        title="Paramètres du site"
        subtitle="Personnalisez le contenu public : identité, contacts, réseaux, bannière, logo et favicon."
      />
      <SettingsForm
        initial={initial}
        logoUrl={s.logoUrl}
        faviconUrl={s.faviconUrl}
        bannerEnabled={s.banner.enabled}
      />
    </>
  );
}

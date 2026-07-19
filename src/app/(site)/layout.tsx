import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [session, settings] = await Promise.all([
    getSession(),
    getSiteSettings(),
  ]);

  const banner = settings.banner;

  return (
    <div className="flex min-h-screen flex-col">
      {banner.enabled && banner.text ? (
        <div className="bg-brand-orange text-center text-sm font-medium text-white">
          <div className="container-cs py-2">
            {banner.linkUrl ? (
              <Link href={banner.linkUrl} className="hover:underline">
                {banner.text}
              </Link>
            ) : (
              banner.text
            )}
          </div>
        </div>
      ) : null}
      <Header session={session} settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}

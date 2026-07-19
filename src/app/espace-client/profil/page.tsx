import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { ProfileForm } from "@/components/dashboard/profile-form";

export default async function ClientProfilePage() {
  const session = await getSession();
  if (!session) return null;

  const user = await prisma.user.findUnique({ where: { id: session.id } });
  if (!user) return null;

  return (
    <>
      <DashHeader
        title="Mon profil"
        subtitle="Gérez vos informations personnelles."
      />
      <div className="max-w-2xl">
        <ProfileForm
          user={{
            name: user.name,
            email: user.email,
            phone: user.phone,
            company: user.company,
          }}
        />
      </div>
    </>
  );
}

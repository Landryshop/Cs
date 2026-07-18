import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { StaffMessages } from "@/components/dashboard/staff-messages";

export default async function StaffMessagesPage() {
  const clients = await prisma.user.findMany({
    where: { role: "CLIENT", messages: { some: {} } },
    include: { messages: { orderBy: { createdAt: "asc" } } },
    orderBy: { name: "asc" },
  });

  const conversations = clients.map((c) => ({
    id: c.id,
    name: c.name,
    email: c.email,
    messages: c.messages,
  }));

  return (
    <>
      <DashHeader
        title="Messages"
        subtitle="Répondez aux messages de vos clients."
      />
      <StaffMessages conversations={conversations} />
    </>
  );
}

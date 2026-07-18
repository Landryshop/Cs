import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { MessageThread } from "@/components/dashboard/message-thread";

export default async function ClientMessagesPage() {
  const session = await getSession();
  if (!session) return null;

  const messages = await prisma.message.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "asc" },
  });

  return (
    <>
      <DashHeader
        title="Messagerie"
        subtitle="Échangez directement avec notre équipe."
      />
      <MessageThread messages={messages} />
    </>
  );
}

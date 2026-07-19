"use client";

import { useState } from "react";
import { MessageThread, type ThreadMessage } from "./message-thread";

type Conversation = {
  id: string;
  name: string;
  email: string;
  messages: ThreadMessage[];
};

export function StaffMessages({
  conversations,
}: {
  conversations: Conversation[];
}) {
  const [activeId, setActiveId] = useState<string | null>(
    conversations[0]?.id ?? null
  );
  const active = conversations.find((c) => c.id === activeId);

  if (conversations.length === 0) {
    return (
      <div className="card p-10 text-center text-slate-500">
        Aucune conversation pour le moment.
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="card h-fit overflow-hidden">
        <ul>
          {conversations.map((c) => {
            const last = c.messages[c.messages.length - 1];
            return (
              <li key={c.id}>
                <button
                  onClick={() => setActiveId(c.id)}
                  className={`w-full border-b border-slate-50 px-4 py-3 text-left transition ${
                    activeId === c.id ? "bg-navy-50" : "hover:bg-navy-50/50"
                  }`}
                >
                  <p className="font-heading text-sm font-bold text-navy">
                    {c.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {last ? last.body : "Nouvelle conversation"}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        {active && (
          <>
            <div className="mb-3">
              <p className="font-heading font-bold text-navy">{active.name}</p>
              <p className="text-sm text-slate-500">{active.email}</p>
            </div>
            <MessageThread
              key={active.id}
              messages={active.messages}
              userId={active.id}
              asStaff
            />
          </>
        )}
      </div>
    </div>
  );
}

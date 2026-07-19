"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSend } from "react-icons/fi";

export type ThreadMessage = {
  id: string;
  subject: string;
  body: string;
  fromStaff: boolean;
  createdAt: string | Date;
};

export function MessageThread({
  messages,
  userId,
  asStaff = false,
}: {
  messages: ThreadMessage[];
  userId?: string;
  asStaff?: boolean;
}) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [subject, setSubject] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setLoading(true);
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, body, userId }),
    });
    setBody("");
    setSubject("");
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="card flex h-[560px] flex-col">
      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {messages.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-400">
            Aucun message. Démarrez la conversation ci-dessous.
          </p>
        ) : (
          messages.map((m) => {
            const mine = asStaff ? m.fromStaff : !m.fromStaff;
            return (
              <div
                key={m.id}
                className={`flex ${mine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                    mine ? "bg-brand-orange text-white" : "bg-navy-50 text-navy"
                  }`}
                >
                  {m.subject && m.subject !== "Message" && (
                    <p className="mb-1 text-xs font-bold opacity-80">
                      {m.subject}
                    </p>
                  )}
                  <p>{m.body}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
      <form onSubmit={send} className="border-t border-slate-100 p-4">
        {!asStaff && (
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Sujet (optionnel)"
            className="mb-2 w-full rounded-md border border-slate-200 px-3 py-2 text-sm focus:border-brand-orange focus:outline-none"
          />
        )}
        <div className="flex gap-2">
          <input
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Écrivez votre message..."
            className="w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
          />
          <button type="submit" disabled={loading} className="btn-orange px-4">
            <FiSend />
          </button>
        </div>
      </form>
    </div>
  );
}

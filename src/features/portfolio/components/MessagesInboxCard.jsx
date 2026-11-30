"use client";

import { CheckCheck, Inbox, Loader2, Mail, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProfileMessages } from "@/features/portfolio/hooks/useProfileMessages";

export function MessagesInboxCard({ isMidnight = false }) {
  const { messages, isLoading, refetch, markAsRead, deleteMessage } =
    useProfileMessages();

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div
      className={`space-y-4 rounded-2xl border p-6 ${
        isMidnight
          ? "border-sky-400/20 bg-[#051424]/85"
          : "border-white/10 bg-zinc-900/80"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Inbox
              className={`h-5 w-5 ${
                isMidnight ? "text-sky-300" : "text-amber-400"
              }`}
            />
            Contact Inbox
            {unreadCount > 0 && (
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                  isMidnight
                    ? "bg-[#bae6fd] text-[#041222]"
                    : "bg-amber-500 text-zinc-950"
                }`}
              >
                {unreadCount} new
              </span>
            )}
          </h2>
          <p className="text-xs text-zinc-400">
            Messages submitted by visitors on your public NFC portfolio.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => refetch()}
          className="border-white/15 bg-white/5 text-xs text-zinc-200 hover:bg-white/10"
        >
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-8 text-zinc-400">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          <span className="text-xs">Loading messages...</span>
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 py-8 text-center text-xs text-zinc-400">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-xl border p-4 transition-colors ${
                msg.isRead
                  ? "border-white/10 bg-zinc-950/50"
                  : isMidnight
                    ? "border-sky-400/40 bg-sky-950/30"
                    : "border-amber-400/40 bg-amber-500/10"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-white">{msg.name}</p>
                  <a
                    href={`mailto:${msg.email}`}
                    className={`inline-flex items-center gap-1 text-xs underline underline-offset-2 ${
                      isMidnight ? "text-sky-300" : "text-amber-300"
                    }`}
                  >
                    <Mail className="h-3 w-3" />
                    {msg.email}
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  {!msg.isRead && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => markAsRead(msg._id)}
                      title="Mark as read"
                      className="h-7 px-2 text-xs text-emerald-300 hover:bg-emerald-500/15"
                    >
                      <CheckCheck className="mr-1 h-3.5 w-3.5" />
                      Mark Read
                    </Button>
                  )}

                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => deleteMessage(msg._id)}
                    title="Delete message"
                    className="h-7 w-7 text-red-400 hover:bg-red-500/15 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-zinc-200">
                {msg.message}
              </p>

              {msg.createdAt && (
                <p className="mt-2 text-[10px] text-zinc-500">
                  {new Date(msg.createdAt).toLocaleString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

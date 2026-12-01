"use client";

import { CheckCheck, Inbox, Loader2, Mail, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProfileMessages } from "@/features/portfolio/hooks/useProfileMessages";

export function MessagesInboxCard() {
  const { messages, isLoading, refetch, markAsRead, deleteMessage } =
    useProfileMessages();

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Inbox className="h-5 w-5 text-sky-500" />
            Contact Inbox
            {unreadCount > 0 && (
              <span className="rounded-full bg-sky-500 px-2 py-0.5 text-xs font-bold text-white">
                {unreadCount} new
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500">
            Messages submitted by visitors on your public NFC portfolio.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => refetch()}
          className="border-sky-200 bg-sky-50 text-xs text-sky-700 hover:bg-sky-100"
        >
          <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-8 text-slate-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-sky-500" />
          <span className="text-xs">Loading messages...</span>
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 py-8 text-center text-xs text-slate-500">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-xl border p-4 transition-colors ${
                msg.isRead
                  ? "border-slate-200 bg-slate-50/60"
                  : "border-sky-200 bg-sky-50/70"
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
                      className="h-7 px-2 text-xs text-sky-600 hover:bg-sky-100"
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
                    className="h-7 w-7 text-red-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                {msg.message}
              </p>

              {msg.createdAt && (
                <p className="mt-2 text-[10px] text-slate-500">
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

"use client";

import { useState } from "react";
import { Calendar, Globe, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { publicApi } from "@/api/public.api";

export function PortfolioContactSection({
  profile,
  extras,
  variant = "editorial",
}) {
  const isMidnight = variant === "midnight";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const social = extras?.socialLinks || {};
  const socialEntries = [
    { key: "facebook", label: "Facebook", url: social.facebook },
    { key: "instagram", label: "Instagram", url: social.instagram },
    { key: "whatsapp", label: "WhatsApp", url: social.whatsapp },
    { key: "twitter", label: "Twitter / X", url: social.twitter },
    { key: "youtube", label: "YouTube", url: social.youtube },
    { key: "linkedin", label: "LinkedIn", url: social.linkedin },
    { key: "github", label: "GitHub", url: social.github },
    { key: "naukri", label: "Naukri", url: social.naukri },
    { key: "behance", label: "Behance", url: social.behance },
    { key: "dribbble", label: "Dribbble", url: social.dribbble },
    { key: "website", label: "Website", url: social.website, icon: Globe },
    { key: "calendly", label: "Book a Call", url: social.calendly, icon: Calendar },
  ].filter((item) => Boolean(item.url));

  const fullName =
    [profile?.fullName, profile?.lastName].filter(Boolean).join(" ") ||
    profile?.name ||
    "Portfolio Owner";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    if (!profile?.userId) {
      toast.error("Unable to identify portfolio recipient.");
      return;
    }

    setIsSending(true);
    try {
      const res = await publicApi.submitContactMessage(profile.userId, {
        name,
        email,
        message,
      });
      toast.success(res.message || "Message sent! Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      toast.error(err?.message || "Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6">
      <div
        className={`grid gap-8 rounded-2xl border p-6 sm:p-8 lg:grid-cols-12 ${
          isMidnight
            ? "border-sky-400/20 bg-[#051424]/90"
            : "border-white/10 bg-zinc-900/80"
        }`}
      >
        <div className="space-y-4 lg:col-span-5">
          <h3 className="portfolio-display text-3xl text-white">
            SEND A MESSAGE
          </h3>
          <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
            Have a project, role, or collaboration in mind? Send a message directly to {fullName}&apos;s inbox.
          </p>

          {socialEntries.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {socialEntries.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.key}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isMidnight
                        ? "border-sky-400/30 bg-sky-950/50 text-sky-100 hover:bg-[#bae6fd] hover:text-[#041222]"
                        : "border-white/15 bg-white/5 text-zinc-100 hover:bg-amber-500 hover:text-zinc-950"
                    }`}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" />}
                    {item.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              placeholder="Your Name"
              disabled={isSending}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 border-white/15 bg-black/35 text-white placeholder:text-zinc-500"
            />
            <Input
              type="email"
              placeholder="Your Email"
              disabled={isSending}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 border-white/15 bg-black/35 text-white placeholder:text-zinc-500"
            />
          </div>
          <textarea
            rows={3}
            placeholder="Your message..."
            disabled={isSending}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-black/35 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isSending}
              className={`font-bold ${
                isMidnight
                  ? "bg-[#bae6fd] text-[#041222] hover:bg-sky-200"
                  : "bg-amber-500 text-zinc-950 hover:bg-amber-400"
              }`}
            >
              {isSending ? (
                <>
                  <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-3.5 w-3.5" />
                  Send Message
                </>
              )}
            </Button>
          </div>
        </form>
      </div>

      <p className="mt-6 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} {fullName}. All rights reserved.
      </p>
    </section>
  );
}

"use client";

import { type FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Bell, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { trackNewsletterSubmit } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function BlogNewsletter() {
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "subscribed" | "unconfigured" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT?.trim() || null;
  const whatsappUpdatesUrl = buildWhatsAppUrl(
    "Hello Pagadala Grand Residency team, please share seasonal stay & Bapatla travel updates when available."
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = email.trim();

    if (!cleaned || !EMAIL_PATTERN.test(cleaned)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (!endpoint) {
      trackNewsletterSubmit({ status: "unconfigured" });
      setStatus("unconfigured");
      setFeedback(
        "Email newsletter delivery is not connected yet. Message our front desk on WhatsApp anytime for seasonal Bapatla stay and travel updates."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleaned }),
      });

      if (!response.ok) {
        throw new Error("Subscription request failed");
      }

      trackNewsletterSubmit({ status: "subscribed" });
      setStatus("subscribed");
      setFeedback(
        "Thank you. You are subscribed to seasonal Bapatla travel and stay guides."
      );
      setEmail("");
    } catch {
      trackNewsletterSubmit({ status: "error" });
      setStatus("error");
      setFeedback(
        "We could not complete your request right now. Please try again later."
      );
    }
  }

  return (
    <section
      aria-label="Subscribe to Travel and Stay Guides"
      className="relative overflow-hidden border-t border-[#C6A15B]/25 bg-[#092E27] py-10 text-[#FAF8F2] sm:py-12"
    >
      {/* Subtle botanical background contour */}
      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 text-[#C6A15B]/10"
      >
        <path
          d="M18 164C54 114 96 86 160 72"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <circle cx="96" cy="96" r="46" stroke="currentColor" strokeWidth="1" />
      </svg>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
          {/* Left Icon & Copy */}
          <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/45 bg-[#071F1B] text-[#C6A15B] shadow-inner">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#FAF8F2] sm:text-[28px]">
                Stay Updated with Travel &amp; Stay Guides
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[#F5F0E5]/80">
                Get the latest travel tips, local guides and hotel updates from
                Pagadala Grand Residency.
              </p>
            </div>
          </div>

          {/* Right Subscription Form */}
          <div className="w-full max-w-md lg:max-w-lg shrink-0">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch sm:rounded-xl sm:bg-[#FFFFFF] sm:p-1.5 sm:shadow-[0_12px_28px_rgba(7,31,27,0.35)]"
            >
              <label htmlFor="blog-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="blog-newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (status !== "idle") {
                    setStatus("idle");
                    setFeedback("");
                  }
                }}
                placeholder="Enter your email address"
                aria-invalid={status === "error"}
                className="min-h-[46px] w-full flex-1 rounded-xl border border-[#E8E1D5] bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#20231F] placeholder:text-[#5E5C54] focus:border-[#C6A15B] focus:outline-none sm:border-0 sm:rounded-lg"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#C6A15B] px-6 py-2.5 text-sm font-semibold text-[#071F1B] transition-colors hover:bg-[#b59049] disabled:opacity-70 sm:rounded-lg"
              >
                {status === "submitting" ? "Submitting..." : "Subscribe"}
              </button>
            </form>

            {status === "error" && feedback && (
              <p
                role="alert"
                className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-[#F5F0E5] lg:justify-start"
              >
                <AlertCircle
                  className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]"
                  aria-hidden="true"
                />
                <span>{feedback}</span>
              </p>
            )}

            {status === "subscribed" && feedback && (
              <p
                role="status"
                className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-[#C6A15B] lg:justify-start"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{feedback}</span>
              </p>
            )}

            {status === "unconfigured" && feedback && (
              <div
                role="status"
                className="mt-3 rounded-xl border border-[#C6A15B]/35 bg-[#071F1B]/80 px-3.5 py-2.5 text-left text-xs text-[#F5F0E5]/90"
              >
                <p>{feedback}</p>
                {whatsappUpdatesUrl && (
                  <a
                    href={whatsappUpdatesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#C6A15B] underline-offset-4 hover:underline"
                  >
                    <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Connect via WhatsApp Updates</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

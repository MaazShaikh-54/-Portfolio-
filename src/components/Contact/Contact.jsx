"use client";

import { useState } from "react";
import Section from "@/components/common/Section";
import { contactFormEndpoint } from "@/data/site";
import ComicSticker from "./ComicSticker";

// Messages shown under the button for each result
const messages = {
  success: "Message sent successfully! I'll get back to you soon.",
  error: "Something went wrong. Please try again in a moment.",
  offline: "You seem to be offline. Check your connection and try again.",
  timeout: "The request took too long. Please try again.",
};

const inputClass =
  "w-full rounded border border-line bg-transparent p-2 focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none";

export default function Contact() {
  // "idle" | "sending" | "success" | "error" | "offline" | "timeout"
  const [status, setStatus] = useState("idle");
  const sending = status === "sending";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return; // ignore double clicks

    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }

    const form = e.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch(contactFormEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
        signal: AbortSignal.timeout(15000), // give up after 15 seconds
      });

      if (response.ok) {
        form.reset(); // only clear the form when it really was sent
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus(err.name === "TimeoutError" ? "timeout" : "error");
    }
  };

  return (
    <Section
      id="contact"
      variant="dark"
      pattern="bg-grid-dark"
      eyebrow="contact"
      heading="Let's build something together"
      intro="Have a project, a role or just a question? Drop me a message."
      aside={
        <ComicSticker className="mt-8 w-40 -rotate-3 drop-shadow-[4px_6px_0_rgb(0_0_0/0.25)] transition-transform duration-300 sm:w-48 lg:w-60 lg:motion-safe:hover:rotate-2" />
      }
    >
      <div>
      {/* action + method make the form still work if JavaScript fails to load */}
      <form
        action={contactFormEndpoint}
        method="POST"
        onSubmit={handleSubmit}
        className='relative mx-auto w-full max-w-lg overflow-hidden rounded-lg border-2 border-white/15 bg-surface p-6 text-white shadow-[8px_8px_0_0_var(--color-brand)] before:pointer-events-none before:absolute before:-top-20 before:-left-20 before:size-40 before:rounded-full before:bg-brand/25 before:shadow-lg before:shadow-brand/30 before:content-[""] after:pointer-events-none after:absolute after:right-4 after:-bottom-8 after:size-16 after:rounded-full after:bg-sun/30 after:content-[""]'
      >
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium" htmlFor="name">Name</label>
          <input className={inputClass} type="text" id="name" name="name" autoComplete="name" maxLength={100} required />
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium" htmlFor="email">Email</label>
          <input className={inputClass} type="email" id="email" name="email" autoComplete="email" maxLength={150} required />
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium" htmlFor="message">Message</label>
          <textarea className={inputClass} id="message" name="message" rows={4} minLength={5} maxLength={5000} required />
        </div>

        {/* Spam trap: hidden from people, bots fill it in and Formspree drops the message */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        <button
          type="submit"
          disabled={sending}
          className="flex w-full items-center justify-center rounded border border-brand bg-brand px-4 py-2 font-semibold text-ink transition-colors hover:bg-sun disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              <span className="sr-only">Sending…</span>
            </>
          ) : (
            "Send"
          )}
        </button>

        {/* Screen readers announce this text when it changes */}
        <p role="status" aria-live="polite" className={`mt-3 text-center text-sm ${status === "success" ? "text-brand" : "text-accent"}`}>
          {messages[status] ?? ""}
        </p>
      </form>

      </div>
    </Section>
  );
}

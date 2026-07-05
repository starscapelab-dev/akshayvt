"use client";

import { useState } from "react";
import { Button } from "./Button";

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxZky7Lad27z40XZR4JKLIXG1VwrWtmxY28SImwRnTeS9wD7recxbKwgz26KX4-3W4GqA/exec";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      service: formData.get("service") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // With no-cors mode, we can't read the response, but if no error was thrown, assume success
      setIsSubmitted(true);

      // Reset form
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setError("Something went wrong. Please try WhatsApp instead.");
      console.error("Form submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="serif text-2xl font-medium mb-2">Message sent!</h3>
        <p className="text-ink-2 mb-6">I'll get back to you within 24 hours.</p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-accent hover:underline text-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-[600px]:gap-4">
      <div className="grid grid-cols-2 gap-4 max-[600px]:gap-3 max-[600px]:grid-cols-1">
        <div className="flex flex-col gap-2">
          <label className="mono text-[11px] max-[480px]:text-[10px] uppercase tracking-[.14em] text-muted">
            Your name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Ayesha Rahman"
            required
            className="px-4 max-[480px]:px-3 py-3 max-[480px]:py-2.5 rounded-sm bg-white/[.04] border border-white/10 text-ink text-[15px] max-[480px]:text-[14px] placeholder:text-muted-2 focus:border-accent focus:outline-none transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="mono text-[11px] max-[480px]:text-[10px] uppercase tracking-[.14em] text-muted">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="ayesha@company.ae"
            required
            className="px-4 max-[480px]:px-3 py-3 max-[480px]:py-2.5 rounded-sm bg-white/[.04] border border-white/10 text-ink text-[15px] max-[480px]:text-[14px] placeholder:text-muted-2 focus:border-accent focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 max-[600px]:gap-3 max-[600px]:grid-cols-1">
        <div className="flex flex-col gap-2">
          <label className="mono text-[11px] max-[480px]:text-[10px] uppercase tracking-[.14em] text-muted">
            Phone (optional)
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="+971 50 000 0000"
            className="px-4 max-[480px]:px-3 py-3 max-[480px]:py-2.5 rounded-sm bg-white/[.04] border border-white/10 text-ink text-[15px] max-[480px]:text-[14px] placeholder:text-muted-2 focus:border-accent focus:outline-none transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="mono text-[11px] max-[480px]:text-[10px] uppercase tracking-[.14em] text-muted">
            What you need
          </label>
          <select
            name="service"
            className="px-4 max-[480px]:px-3 py-3 max-[480px]:py-2.5 rounded-sm bg-white/[.04] border border-white/10 text-ink text-[15px] max-[480px]:text-[14px] focus:border-accent focus:outline-none transition-colors appearance-none cursor-pointer"
          >
            <option>New website build</option>
            <option>Fix an existing site</option>
            <option>Maintenance retainer</option>
            <option>SEO & performance</option>
            <option>AI integration</option>
            <option>Not sure yet — let's chat</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="mono text-[11px] max-[480px]:text-[10px] uppercase tracking-[.14em] text-muted">
          Tell me about your project
        </label>
        <textarea
          name="message"
          rows={4}
          placeholder="A few sentences about your business, the site, and what you're hoping to achieve."
          required
          className="px-4 max-[480px]:px-3 py-3 max-[480px]:py-2.5 rounded-sm bg-white/[.04] border border-white/10 text-ink text-[15px] max-[480px]:text-[14px] placeholder:text-muted-2 focus:border-accent focus:outline-none transition-colors resize-none"
        />
      </div>

      {error && (
        <div className="text-red-400 text-sm bg-red-400/10 px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      <div className="flex items-center gap-3 pt-2 max-[480px]:flex-col max-[480px]:items-stretch">
        <Button variant="primary" type="submit" showChevron disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
        <span className="text-xs max-[480px]:text-[11px] text-muted max-[480px]:text-center">
          Usually reply within <b className="text-ink">4 hours</b>
        </span>
      </div>
    </form>
  );
}

"use client";

import {
  enquiryKindLabel,
  enquiryKinds,
  type EnquiryKind,
  whatsappUrl,
} from "@/lib/site";
import { FormEvent, useMemo, useState } from "react";

const initial = {
  name: "",
  phone: "",
  email: "",
  guests: "",
  dates: "",
  kind: "wedding" as EnquiryKind,
  message: "",
};

export function EnquiryForm() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const composed = useMemo(() => {
    const lines = [
      `Hello Kasturi Bagh, I would like to enquire about ${enquiryKindLabel(form.kind)}.`,
      form.name && `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.guests && `Guests: ${form.guests}`,
      form.dates && `Preferred dates: ${form.dates}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [form]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappUrl(composed), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field =
    "w-full border-0 border-b border-ink/20 bg-transparent py-3.5 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-gold";

  return (
    <form onSubmit={onSubmit} className="grid gap-7 md:grid-cols-2">
      <label className="block">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Name</span>
        <input
          required
          name="name"
          autoComplete="name"
          className={field}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Phone</span>
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          className={field}
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Email</span>
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          className={field}
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">
          Number of guests
        </span>
        <input
          name="guests"
          inputMode="numeric"
          className={field}
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">
          Preferred dates
        </span>
        <input
          name="dates"
          className={field}
          placeholder="e.g. 12–14 November"
          value={form.dates}
          onChange={(e) => setForm({ ...form, dates: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">
          Type of enquiry
        </span>
        <select
          name="kind"
          className={`${field} appearance-none rounded-none`}
          value={form.kind}
          onChange={(e) => {
            const next = enquiryKinds.find((item) => item.value === e.target.value);
            if (!next) return;
            setForm({ ...form, kind: next.value });
          }}
        >
          {enquiryKinds.map((kind) => (
            <option key={kind.value} value={kind.value}>
              {kind.label}
            </option>
          ))}
        </select>
      </label>
      <label className="md:col-span-2">
        <span className="text-[0.68rem] uppercase tracking-[0.22em] text-muted">Message</span>
        <textarea
          name="message"
          rows={4}
          className={`${field} resize-none`}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </label>
      <div className="flex flex-col gap-3 md:col-span-2 md:flex-row md:items-center">
        <button
          type="submit"
          className="min-h-12 w-full border border-ink bg-ink px-8 py-3 text-[0.72rem] uppercase tracking-[0.18em] text-ivory transition hover:bg-teal hover:border-teal sm:w-auto"
        >
          Send via WhatsApp
        </button>
        <p className="text-sm text-muted">
          {sent
            ? "WhatsApp is opening with your enquiry."
            : "This sends your details to the resort on WhatsApp. There is no online booking."}
        </p>
      </div>
    </form>
  );
}

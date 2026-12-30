"use client";

import type { FormEvent } from "react";
import { Send } from "lucide-react";
import { company } from "@/content/company";
import { contactCopy } from "@/content/contact";

const fieldClassName =
  "w-full rounded-[var(--radius-control)] border border-ink/10 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/40 outline-none transition-colors focus:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

const labelClassName =
  "mb-2 block font-mono text-eyebrow font-medium uppercase text-ink/55";

export function ContactForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const lines = [`Nama: ${name}`, `Email: ${email}`];
    if (phone) lines.push(`No. WhatsApp: ${phone}`);
    lines.push("", message);
    const body = lines.join("\n");

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value === "email") {
      const subject = encodeURIComponent(`Pesan dari ${name || "pengunjung situs"}`);
      window.location.href = `mailto:${company.contact.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
      return;
    }

    window.open(
      `${company.contact.whatsapp}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col rounded-[var(--radius-card)] bg-stone p-5 text-ink sm:p-7 md:p-8"
    >
      <div className="grid flex-1 gap-5 sm:grid-cols-2 sm:grid-rows-[auto_auto_1fr]">
        <div>
          <label htmlFor="contact-name" className={labelClassName}>
            {contactCopy.form.name.label}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={contactCopy.form.name.placeholder}
            className={fieldClassName}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClassName}>
            {contactCopy.form.email.label}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={contactCopy.form.email.placeholder}
            className={fieldClassName}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-phone" className={labelClassName}>
            {contactCopy.form.phone.label}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={contactCopy.form.phone.placeholder}
            className={fieldClassName}
          />
        </div>
        <div className="flex flex-col sm:col-span-2">
          <label htmlFor="contact-message" className={labelClassName}>
            {contactCopy.form.message.label}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            placeholder={contactCopy.form.message.placeholder}
            className={`${fieldClassName} min-h-[150px] flex-1 resize-none`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          value="whatsapp"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-mint/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          {contactCopy.form.submitWhatsapp}
          <Send aria-hidden="true" className="size-3.5" />
        </button>
        <button
          type="submit"
          value="email"
          className="inline-flex h-11 items-center rounded-full border border-ink/15 bg-white px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
        >
          {contactCopy.form.submitEmail}
        </button>
      </div>
    </form>
  );
}

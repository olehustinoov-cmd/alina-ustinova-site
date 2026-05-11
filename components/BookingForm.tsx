"use client";

import { useState } from "react";

const serviceOptions = [
  "Bridal Makeup",
  "Evening / Special Event Makeup",
  "Photoshoot Makeup",
  "Makeup Lesson",
  "Brow Shaping / Tinting",
  "Brow Lamination",
  "Russian Manicure",
  "Russian Pedicure",
  "Nail Extensions",
  "Academy Course",
  "Other",
];

export default function BookingForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const data = new FormData(e.currentTarget);
    const payload = Object.fromEntries(data.entries());

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-line bg-card p-10 text-center">
        <p className="font-serif text-3xl mb-4">Thank you.</p>
        <p className="text-muted">
          Your request has been received. Alina will be in touch within 24
          hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>

      <div>
        <label className="block text-xs tracking-luxe uppercase text-muted mb-2">
          Service
        </label>
        <select
          name="service"
          required
          className="w-full bg-transparent border-b border-foreground py-3 px-0 focus:outline-none focus:border-accent"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <Field label="Preferred date(s)" name="date" placeholder="e.g. June 12 or weekend of June 15" />

      <div>
        <label className="block text-xs tracking-luxe uppercase text-muted mb-2">
          Message
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full bg-transparent border-b border-foreground py-3 px-0 focus:outline-none focus:border-accent resize-none"
          placeholder="Anything Alina should know in advance"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="text-[13px] tracking-luxe uppercase bg-foreground text-background px-8 py-4 hover:bg-accent transition-colors disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send Request"}
        </button>
        {status === "error" && (
          <p className="text-sm text-red-700">
            Something went wrong. Please try again or contact directly.
          </p>
        )}
      </div>

      <p className="text-xs text-muted pt-2">
        By submitting, you agree to be contacted regarding your inquiry.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs tracking-luxe uppercase text-muted mb-2">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-foreground py-3 px-0 focus:outline-none focus:border-accent"
      />
    </div>
  );
}

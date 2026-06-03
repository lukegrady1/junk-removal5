"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const SERVICE_OPTIONS = [
  "Residential Junk Removal",
  "Commercial Cleanout",
  "Appliance Disposal",
  "Construction Debris",
  "Furniture Removal",
];

const labelClass =
  "block text-sm font-bold uppercase tracking-widest text-near-black mb-2";

const inputClass =
  "w-full border border-near-black bg-white px-4 py-3 font-body text-base text-near-black placeholder:text-near-black/40 outline-none focus:border-2 focus:border-forest transition-colors duration-150";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend — form submission handled here
    console.log("Form submitted:", formData);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClass}>
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className={inputClass}
          style={{ borderRadius: 0 }}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className={labelClass}>
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(603) 000-0000"
          value={formData.phone}
          onChange={handleChange}
          className={inputClass}
          style={{ borderRadius: 0 }}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="email@example.com"
          value={formData.email}
          onChange={handleChange}
          className={inputClass}
          style={{ borderRadius: 0 }}
        />
      </div>

      {/* Service Type */}
      <div>
        <label htmlFor="serviceType" className={labelClass}>
          Service Type
        </label>
        <select
          id="serviceType"
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          className={cn(
            inputClass,
            "appearance-none cursor-pointer",
            !formData.serviceType && "text-near-black/40"
          )}
          style={{ borderRadius: 0 }}
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="text-near-black">
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us what you need hauled away…"
          value={formData.message}
          onChange={handleChange}
          className={cn(inputClass, "resize-none")}
          style={{ borderRadius: 0 }}
        />
      </div>

      <div>
        <Button variant="primary" type="submit" className="w-full sm:w-auto">
          Get it hauled
        </Button>
      </div>
    </form>
  );
}

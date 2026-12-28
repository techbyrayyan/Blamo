"use client";

import { useState } from "react";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923296152929";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "Complaint",
  orderRef: "",
  message: "",
};

export default function ContactUsForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successData, setSuccessData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildWhatsAppUrl = (submitted, inquiryId) => {
    const lines = [
      "*BLAMO — Customer Support / Complaint*",
      `Ticket ID: ${inquiryId}`,
      `Type: ${submitted.inquiryType}`,
      `Name: ${submitted.fullName}`,
      `Phone: ${submitted.phone}`,
      `Email: ${submitted.email}`,
      submitted.orderRef ? `Order / Product Ref: ${submitted.orderRef}` : null,
      `Details: ${submitted.message}`,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessData(null);
    setLoading(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      const whatsappUrl = buildWhatsAppUrl(form, data.inquiryId);
      setSuccessData({
        inquiryId: data.inquiryId,
        whatsappUrl,
      });
      setForm(INITIAL_FORM);

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-8 lg:p-10 shadow-sm space-y-5 sm:space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="cu-fullName"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Full Name <span className="text-[#781e2d]">*</span>
          </label>
          <input
            id="cu-fullName"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={handleChange}
            placeholder="e.g. Ali Raza"
            className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="cu-email"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Email Address <span className="text-[#781e2d]">*</span>
          </label>
          <input
            id="cu-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="e.g. ali@example.com"
            className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
          />
        </div>

        {/* Phone / WhatsApp */}
        <div className="space-y-1.5">
          <label
            htmlFor="cu-phone"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Phone / WhatsApp Number <span className="text-[#781e2d]">*</span>
          </label>
          <input
            id="cu-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 0300 1234567"
            className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
          />
        </div>

        {/* Inquiry / Complaint Type */}
        <div className="space-y-1.5">
          <label
            htmlFor="cu-inquiryType"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Reason / Topic <span className="text-[#781e2d]">*</span>
          </label>
          <select
            id="cu-inquiryType"
            name="inquiryType"
            value={form.inquiryType}
            onChange={handleChange}
            className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#781e2d] transition-colors"
          >
            <option value="Complaint">Complaint</option>
            <option value="Order Issue / Tracking">Order Issue / Tracking</option>
            <option value="Exchange / Return">Exchange / Return</option>
            <option value="Product / Sizing Question">Product / Sizing Question</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* Optional Order / Product Ref */}
      <div className="space-y-1.5">
        <label
          htmlFor="cu-orderRef"
          className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Order ID or Product Name (Optional)
        </label>
        <input
          id="cu-orderRef"
          name="orderRef"
          type="text"
          value={form.orderRef}
          onChange={handleChange}
          placeholder="e.g. Oxblood Jacket or Order Ref ID"
          className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
        />
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="cu-message"
          className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Complaint / Message Details <span className="text-[#781e2d]">*</span>
        </label>
        <textarea
          id="cu-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Describe your complaint, exchange request, or question..."
          className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors resize-y"
        />
      </div>

      {error && (
        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {successData && (
        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 space-y-2">
          <p className="font-semibold">
            Thank you! Your message has been submitted and WhatsApp support is
            opening.
          </p>
          <a
            href={successData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-bold underline text-[#781e2d] hover:text-[#430000]"
          >
            Click here if WhatsApp did not open automatically →
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-[#781e2d] hover:bg-[#5e1522] disabled:opacity-60 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
      >
        {loading ? "Submitting..." : "Submit & Send on WhatsApp"}
      </button>
    </form>
  );
}

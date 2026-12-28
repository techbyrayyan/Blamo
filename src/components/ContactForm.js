"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { jacketProducts } from "@/data/products";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923296152929";

const SIZES = ["S", "M", "L", "XL"];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const paramJacket = searchParams.get("jacket");
  const paramSize = searchParams.get("size");
  const paramQty = Number(searchParams.get("qty"));

  const matchedProduct =
    jacketProducts.find((p) => p.slug === paramJacket) || jacketProducts[0];

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    jacketName: matchedProduct.name,
    size: SIZES.includes(paramSize) ? paramSize : "L",
    quantity: Number.isInteger(paramQty) && paramQty >= 1 ? paramQty : 1,
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successData, setSuccessData] = useState(null);

  useEffect(() => {
    if (paramJacket) {
      const found = jacketProducts.find((p) => p.slug === paramJacket);
      if (found) {
        setForm((prev) => ({
          ...prev,
          jacketName: found.name,
          size: SIZES.includes(paramSize) ? paramSize : prev.size,
          quantity:
            Number.isInteger(paramQty) && paramQty >= 1 ? paramQty : prev.quantity,
        }));
      }
    }
  }, [paramJacket, paramSize, paramQty]);

  const selectedProduct =
    jacketProducts.find((p) => p.name === form.jacketName) || jacketProducts[0];
  const totalPrice = selectedProduct.priceNum * form.quantity;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Math.max(1, Number(value) || 1) : value,
    }));
  };

  const buildWhatsAppUrl = (submittedForm, contactId, total) => {
    const lines = [
      "*BLAMO — Order & Contact Confirmation*",
      `Ref ID: ${contactId}`,
      `Jacket: ${submittedForm.jacketName}`,
      `Size: ${submittedForm.size}`,
      `Quantity: ${submittedForm.quantity}`,
      `Total: Rs. ${total.toLocaleString()}`,
      "--- Customer Details ---",
      `Name: ${submittedForm.fullName}`,
      `Phone: ${submittedForm.phone}`,
      `Email: ${submittedForm.email}`,
      submittedForm.city ? `City: ${submittedForm.city}` : null,
      `Address: ${submittedForm.address}`,
      `Message: ${submittedForm.message}`,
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
      const payload = {
        ...form,
        totalPrice,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      const whatsappUrl = buildWhatsAppUrl(payload, data.contactId, totalPrice);
      setSuccessData({
        contactId: data.contactId,
        whatsappUrl,
      });

      setForm({
        fullName: "",
        email: "",
        phone: "",
        city: "",
        address: "",
        jacketName: jacketProducts[0].name,
        size: "L",
        quantity: 1,
        message: "",
      });

      // Open WhatsApp confirmation immediately on form submit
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
      {/* Order / Jacket Selection */}
      <div className="p-3.5 sm:p-5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-4">
        <div className="flex flex-wrap items-start sm:items-center justify-between gap-3 pb-3 border-b border-neutral-200">
          <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
            <div className="relative w-14 h-16 shrink-0 rounded-lg border border-neutral-200 bg-white overflow-hidden">
              <Image
                src={selectedProduct.images[0]?.src || "/jackets/oxblood 2-nobg.png"}
                alt={selectedProduct.name}
                fill
                sizes="56px"
                className="object-contain p-1"
              />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#781e2d]">
                Selected Order
              </p>
              <p className="text-sm font-bold text-[#111111]">
                {selectedProduct.name}
              </p>
              <p className="text-xs text-neutral-500">
                Size {form.size} • Qty {form.quantity} • {selectedProduct.price} each
              </p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              Total
            </p>
            <p className="text-base font-bold text-[#111111]">
              Rs. {totalPrice.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          {/* Jacket Name */}
          <div className="sm:col-span-6 space-y-1.5">
            <label
              htmlFor="jacketName"
              className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
            >
              Jacket <span className="text-[#781e2d]">*</span>
            </label>
            <select
              id="jacketName"
              name="jacketName"
              required
              value={form.jacketName}
              onChange={handleChange}
              className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#781e2d] transition-colors"
            >
              {jacketProducts.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name} — {p.price}
                </option>
              ))}
            </select>
          </div>

          {/* Size */}
          <div className="sm:col-span-3 space-y-1.5">
            <label
              htmlFor="size"
              className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
            >
              Size <span className="text-[#781e2d]">*</span>
            </label>
            <select
              id="size"
              name="size"
              required
              value={form.size}
              onChange={handleChange}
              className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#781e2d] transition-colors"
            >
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div className="sm:col-span-3 space-y-1.5">
            <label
              htmlFor="quantity"
              className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
            >
              Quantity <span className="text-[#781e2d]">*</span>
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              min={1}
              max={20}
              required
              value={form.quantity}
              onChange={handleChange}
              className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#781e2d] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Customer Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Full Name <span className="text-[#781e2d]">*</span>
          </label>
          <input
            id="fullName"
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
            htmlFor="email"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Email Address <span className="text-[#781e2d]">*</span>
          </label>
          <input
            id="email"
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
            htmlFor="phone"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Phone / WhatsApp Number <span className="text-[#781e2d]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. 0300 1234567"
            className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
          />
        </div>

        {/* City */}
        <div className="space-y-1.5">
          <label
            htmlFor="city"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            City
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={form.city}
            onChange={handleChange}
            placeholder="e.g. Lahore, Karachi, Islamabad"
            className="w-full px-3.5 sm:px-4 py-3 text-base sm:text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
          />
        </div>
      </div>

      {/* Address */}
      <div className="space-y-1.5">
        <label
          htmlFor="address"
          className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Address <span className="text-[#781e2d]">*</span>
        </label>
        <input
          id="address"
          name="address"
          type="text"
          required
          value={form.address}
          onChange={handleChange}
          placeholder="House / Street / Area"
          className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#781e2d] transition-colors"
        />
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
        >
          Message / Order Notes <span className="text-[#781e2d]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Write any delivery instructions, sizing notes, or questions..."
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
            Thank you! Your order & details have been saved and WhatsApp
            confirmation is ready.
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
        {loading ? "Submitting..." : "Submit & Confirm on WhatsApp"}
      </button>
    </form>
  );
}

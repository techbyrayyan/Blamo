import Link from "next/link";
import ContactUsForm from "@/components/ContactUsForm";

export const metadata = {
  title: "Contact Us — Blamo",
  description:
    "Submit complaints, exchange requests, or support queries to Blamo.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111111] py-8 sm:py-14 lg:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8">
        <div className="text-center space-y-2.5 sm:space-y-3">
          <p className="text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-[#888888] font-medium">
            Customer Support & Complaints
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#781e2d] tracking-tight uppercase">
            Contact Us
          </h1>
          <p className="text-sm text-[#666666] max-w-xl mx-auto leading-relaxed">
            This page is for complaints, exchange/return requests, and general
            support. Direct WhatsApp Support:{" "}
            <span className="font-bold text-[#111111]">0329 6152929</span>
          </p>
        </div>

        {/* Important Order Notice */}
        <div className="rounded-xl border border-[#781e2d]/25 bg-[#781e2d]/5 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#781e2d]">
              Want to Place an Order?
            </p>
            <p className="text-xs text-neutral-700 leading-relaxed">
              Orders are not placed through Contact Us. Please select your
              jacket from our Shop page and click{" "}
              <span className="font-bold">Buy Now</span> to place your order.
            </p>
          </div>
          <Link
            href="/shop"
            className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 bg-[#781e2d] hover:bg-[#5e1522] text-white text-[11px] font-bold uppercase tracking-[0.18em] transition-colors"
          >
            Go to Shop
          </Link>
        </div>

        <ContactUsForm />
      </div>
    </div>
  );
}

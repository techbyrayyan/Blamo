import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Checkout — Blamo",
  description:
    "Complete your order details and confirm directly on WhatsApp.",
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111111] py-8 sm:py-14 lg:py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6 sm:space-y-10">
        <div className="text-center space-y-2.5 sm:space-y-3">
          <p className="text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-[#888888] font-medium">
            Order Summary & Details
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#781e2d] tracking-tight uppercase">
            Checkout
          </h1>
          <p className="text-sm text-[#666666] max-w-lg mx-auto leading-relaxed">
            Review your selected jacket, size, quantity, and price below, then
            enter your details to confirm your order on WhatsApp.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="bg-white border border-neutral-200 rounded-2xl p-10 text-center text-sm text-neutral-500">
              Loading checkout...
            </div>
          }
        >
          <ContactForm />
        </Suspense>
      </div>
    </div>
  );
}

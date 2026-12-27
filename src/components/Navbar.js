"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact Us" },
];

function ShoppingBagIcon({ className = "w-6 h-6" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const {
    items,
    totalItems,
    subtotal,
    isCartOpen,
    openCart,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] grid grid-cols-3 items-center">
          {/* Left Nav Links */}
          <div className="justify-self-start flex items-center gap-4 sm:gap-8">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`text-xs sm:text-sm font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-300 relative group ${
                    isActive
                      ? "text-[#781e2d]"
                      : "text-[#781e2d]/70 hover:text-[#781e2d]"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#781e2d] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Centered Logo */}
          <Link href="/" className="justify-self-center flex items-center">
            <Image
              src="/logo.png"
              alt="Blamo"
              width={260}
              height={90}
              priority
              className="h-11 sm:h-14 w-auto object-contain"
            />
          </Link>

          {/* Right Cart Button */}
          <div className="justify-self-end flex items-center">
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative p-2 text-[#781e2d] hover:text-[#430000] transition-colors cursor-pointer"
            >
              <ShoppingBagIcon className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#781e2d] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Slide-Over Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          {/* Backdrop */}
          <div
            onClick={closeCart}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-200">
              <div className="flex items-center gap-2.5">
                <h2 className="font-heading text-lg font-bold tracking-wide uppercase text-[#111111]">
                  Your Cart
                </h2>
                <span className="text-xs font-semibold text-neutral-500">
                  ({totalItems})
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 hover:text-[#111111] hover:bg-neutral-100 transition-colors cursor-pointer text-xl leading-none"
              >
                ×
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 text-neutral-400 flex items-center justify-center">
                    <ShoppingBagIcon className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#111111] uppercase tracking-wider">
                      Your cart is empty
                    </p>
                    <p className="text-xs text-neutral-500">
                      Add items to see them here.
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-2 inline-flex items-center justify-center px-6 py-3 bg-[#781e2d] hover:bg-[#5e1522] text-white text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                  >
                    Shop Jackets
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {items.map((item) => (
                    <div
                      key={`${item.slug}-${item.size}`}
                      className="py-4 first:pt-0 flex gap-4"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="relative w-20 h-24 shrink-0 rounded-lg border border-neutral-200 bg-white overflow-hidden"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-contain p-1.5"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeCart}
                              className="text-xs font-bold uppercase tracking-wide text-[#111111] hover:text-[#781e2d] transition-colors line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.slug, item.size)}
                              aria-label={`Remove ${item.name}`}
                              className="text-xs text-neutral-400 hover:text-[#781e2d] transition-colors shrink-0 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                          <p className="text-[11px] text-neutral-500 mt-1">
                            {item.colorName} • Size {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-neutral-300 rounded">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.slug, item.size, -1)
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 flex items-center justify-center text-sm text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                            >
                              −
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-[#111111]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.slug, item.size, 1)
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 flex items-center justify-center text-sm text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-xs font-bold text-[#111111]">
                            Rs. {(item.priceNum * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {items.length > 0 && (
              <div className="border-t border-neutral-200 px-6 py-5 space-y-4 bg-neutral-50">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold uppercase tracking-wider text-neutral-600">
                    Subtotal
                  </span>
                  <span className="font-bold text-base text-[#111111]">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="px-4 py-3 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="flex-1 py-3 bg-[#781e2d] hover:bg-[#5e1522] text-white text-xs font-bold uppercase tracking-[0.18em] text-center transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

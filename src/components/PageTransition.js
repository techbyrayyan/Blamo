"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function PageTransition() {
  const pathname = usePathname();
  const [phase, setPhase] = useState("covering");
  const prevPathnameRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  // Triggered on initial mount AND every route change (Link, router, Back/Forward)
  useEffect(() => {
    const isInitial = prevPathnameRef.current === null;
    prevPathnameRef.current = pathname;

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    setPhase("covering");

    // Initial open: 450ms hold + 550ms upward wipe = 1.0s total
    // Route change: 150ms hold + 550ms upward wipe = 0.7s total
    const holdMs = isInitial ? 450 : 150;

    const holdTimer = setTimeout(() => {
      setPhase("wiping");
    }, holdMs);

    const doneTimer = setTimeout(() => {
      setPhase("idle");
    }, holdMs + 560);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(doneTimer);
    };
  }, [pathname]);

  // Immediately cover the screen BEFORE Next.js renders the next page on click / Back
  useEffect(() => {
    const startImmediateCover = () => {
      setPhase("covering");
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = setTimeout(() => {
        setPhase("wiping");
        setTimeout(() => setPhase("idle"), 560);
      }, 1000);
    };

    const handleClick = (e) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const anchor = e.target.closest("a[href]");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        if (targetUrl.origin !== window.location.origin) return;
        if (targetUrl.pathname !== window.location.pathname) {
          startImmediateCover();
        }
      } catch {
        // Ignore malformed URLs
      }
    };

    const handlePopState = () => {
      if (window.location.pathname !== prevPathnameRef.current) {
        startImmediateCover();
      }
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, []);

  if (phase === "idle") return null;

  const isWiping = phase === "wiping";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] bg-[#2B050A] flex flex-col items-center justify-center overflow-hidden"
      style={{
        transformOrigin: "top center",
        transform: isWiping ? "scaleY(0)" : "scaleY(1)",
        transition: isWiping
          ? "transform 0.55s cubic-bezier(0.76, 0, 0.24, 1)"
          : "none",
      }}
    >
      <div
        className="flex flex-col items-center justify-center gap-4 select-none px-4"
        style={{
          opacity: isWiping ? 0 : 1,
          transform: isWiping ? "scale(0.95)" : "scale(1)",
          transition: isWiping
            ? "opacity 0.35s ease-out, transform 0.35s ease-out"
            : "none",
        }}
      >
        <Image
          src="/logo-cream.png"
          alt="BLAMO"
          width={360}
          height={124}
          priority
          className="w-52 sm:w-68 md:w-80 h-auto object-contain drop-shadow-lg"
        />
        <span className="w-24 sm:w-36 h-[2.5px] bg-[#F5EFE6]/35 rounded-full shadow-sm" />
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

const AMAZON_URL_RE = /^https?:\/\/(?:www\.)?(?:amazon\.(?:es|com|[a-z.]+)|amzn\.to)\//i;

export default function ClientEffects() {
  const pathname = usePathname();

  // 1. Scroll reveals + subtle .spot radial card spotlight (60fps GPU)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length > 0) {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
      ) {
        els.forEach((el) => el.classList.add("is-visible"));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
        );

        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
      }
    }
  }, [pathname]);

  // 2. Global 0ms capture-phase Amazon click tracker (never blocks or alters href)
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const spot = target?.closest?.(".spot") as HTMLElement | null;
      if (!spot) return;
      const r = spot.getBoundingClientRect();
      spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
      spot.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || !anchor.href || !AMAZON_URL_RE.test(anchor.href)) return;

      try {
        const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
        let visitorId: string | null = null;
        let sessionId: string | null = null;
        try {
          visitorId = window.localStorage.getItem("mihamaca_visitor_id");
          sessionId = window.localStorage.getItem("mihamaca_session_id");
        } catch {
          // ignore storage access issues
        }

        const payload = JSON.stringify({
          action: "track_click",
          category: "amazon",
          target_url: anchor.href,
          page_url: window.location.href,
          article_slug: cleanPath || "home",
          article_title: document.title || "MiHamaca.top",
          visitor_id: visitorId,
          session_id: sessionId,
        });

        let sent = false;
        if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
          sent = navigator.sendBeacon(CHAT_ENDPOINT, payload);
        }
        if (!sent) {
          fetch(CHAT_ENDPOINT, {
            method: "POST",
            body: payload,
            keepalive: true,
          }).catch(() => {});
        }
      } catch {
        // never interfere with native link navigation
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("click", onGlobalClick, true);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("click", onGlobalClick, true);
    };
  }, []);

  return null;
}

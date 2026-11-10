"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion controller (renders nothing).
 *
 * - `[data-reveal]` elements fade up the first time they scroll into view.
 *   The hidden state only applies once `motion-ready` is on <html>, so
 *   content is never hidden without JS or when reduced motion is requested.
 * - `[data-anim]` containers get `data-anim="paused"` while off screen, which
 *   pauses every CSS animation inside them (hero artwork, flow lines).
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      root.classList.remove("motion-ready");
      return;
    }

    const show = (el: Element) => el.setAttribute("data-shown", "");

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    const playback = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.setAttribute(
            "data-anim",
            entry.isIntersecting ? "running" : "paused",
          );
        }
      },
      { rootMargin: "120px 0px" },
    );

    // Tracked separately: one element can be both revealed and paused.
    const revealing = new WeakSet<Element>();
    const pausing = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (revealing.has(el)) return;
        revealing.add(el);
        if (el.hasAttribute("data-shown")) return;
        reveal.observe(el);
      });
      document.querySelectorAll("[data-anim]").forEach((el) => {
        if (pausing.has(el)) return;
        pausing.add(el);
        playback.observe(el);
      });
    };

    scan();
    root.classList.add("motion-ready");

    // Pick up content added later (client navigation, "view all" lists).
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      reveal.disconnect();
      playback.disconnect();
    };
  }, [pathname]);

  return null;
}

"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Section content fades up as it scrolls into view. Content is visible by default:
// only elements still below the fold get hidden, so there is no flash, no-JS and
// reduced-motion users see everything, and nothing is ever stuck invisible.
export function ScrollAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = Array.from(document.querySelectorAll<HTMLElement>("section .container > *"))
          .flatMap((el) => (el.classList.contains("grid") ? Array.from(el.children as HTMLCollectionOf<HTMLElement>) : [el]))
          .filter((el) => !el.closest("[data-no-animate]") && el.getBoundingClientRect().top > window.innerHeight);

        if (!targets.length) return;
        gsap.set(targets, { autoAlpha: 0, y: 28 });
        ScrollTrigger.batch(targets, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
        });
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}

// Static ambient glow. No blur filters or infinite animations: those are what made mobile scroll janky.
export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background:
          "radial-gradient(60% 40% at 15% 0%, rgba(111,168,255,0.10), transparent 70%), radial-gradient(50% 35% at 100% 30%, rgba(182,155,255,0.06), transparent 70%)",
      }}
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Fine-pointer dot with native fallback for controls and accessibility modes.
 * - V8.1 hotspot and trail, with blending limited to the small trail.
 * - Zero React state updates per pointermove.
 * - Stops rAF loop immediately once idle/converged, blurred, hidden, modal open, or reduced-motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ambient = ambientRef.current;
    const follower = followerRef.current;
    const tip = tipRef.current;
    if (!dot || !ambient || !follower || !tip) return;

    const fineMedia = window.matchMedia(
      "(any-pointer: fine) and (forced-colors: none)"
    );
    const reducedMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    let x = 0;
    let y = 0;
    let fx = 0;
    let fy = 0;
    let rafId = 0;
    let lastTime = 0;
    let active = false;

    function isDialogOpen() {
      return Boolean(document.querySelector("dialog[open]"));
    }

    function hide() {
      document.documentElement.classList.remove("pf-custom-cursor");
      active = false;
      lastTime = 0;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      dot?.classList.remove("is-visible", "is-down");
      ambient?.classList.remove("is-visible");
      follower?.classList.remove("is-visible", "is-down", "is-link", "is-caption");
    }

    function glide(now: number) {
      rafId = 0;
      if (!active || !follower) return;
      const dt = Math.min(50, now - lastTime || 16);
      lastTime = now;
      const blend = 1 - Math.exp(-dt / 45);
      fx += (x - fx) * blend;
      fy += (y - fy) * blend;
      follower.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0)`;

      if (Math.hypot(x - fx, y - fy) > 0.25) {
        rafId = requestAnimationFrame(glide);
      } else {
        fx = x;
        fy = y;
        follower.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0)`;
        lastTime = 0;
      }
    }

    function updateTarget(target: EventTarget | null) {
      if (!dot || !ambient || !follower || !tip) return;
      if (
        !fineMedia.matches ||
        reducedMedia.matches ||
        isDialogOpen() ||
        !(target instanceof Element) ||
        target.closest("input, textarea, select, iframe, [contenteditable]:not([contenteditable='false'])")
      ) {
        hide();
        return;
      }

      const tipEl = target.closest("[data-cursor-tip]");
      const caption = tipEl?.getAttribute("data-cursor-tip") ?? "";
      const isInteractive = Boolean(
        target.closest("a, button, [role='button']")
      );

      if (tip.textContent !== caption) {
        tip.textContent = caption;
      }
      follower.classList.toggle("is-caption", Boolean(caption));
      follower.classList.toggle("is-link", isInteractive && !caption);
      follower.classList.toggle("is-flip-x", x > window.innerWidth - 142);
      follower.classList.toggle("is-flip-y", y > window.innerHeight - 68);

      if (!active) {
        fx = x;
        fy = y;
        follower.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0)`;
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      dot.classList.add("is-visible");
      ambient.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      document.documentElement.classList.add("pf-custom-cursor");
      active = true;
      ambient.classList.add("is-visible");
      follower.classList.add("is-visible");

      if (!rafId) {
        rafId = requestAnimationFrame(glide);
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !e.isPrimary) {
        hide();
        return;
      }
      x = e.clientX;
      y = e.clientY;
      updateTarget(e.target);
    }

    function onPointerDown(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      onPointerMove(e);
      if (active) {
        dot?.classList.add("is-down");
        follower?.classList.add("is-down");
      }
    }

    function onPointerUp() {
      dot?.classList.remove("is-down");
      follower?.classList.remove("is-down");
    }

    function onScroll() {
      if (active) updateTarget(document.elementFromPoint(x, y));
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Tab") hide();
    }

    function onVisibilityChange() {
      if (document.hidden) hide();
    }

    const dialogs = new MutationObserver(() => {
      if (isDialogOpen()) hide();
    });
    document.querySelectorAll("dialog").forEach((dialog) => {
      dialogs.observe(dialog, { attributes: true, attributeFilter: ["open"] });
    });

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("keydown", onKeyDown);
    fineMedia.addEventListener("change", hide);
    reducedMedia.addEventListener("change", hide);

    return () => {
      hide();
      dialogs.disconnect();
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("keydown", onKeyDown);
      fineMedia.removeEventListener("change", hide);
      reducedMedia.removeEventListener("change", hide);
    };
  }, []);

  return (
    <>
      <div ref={ambientRef} className="pf-ambient" aria-hidden="true" />
      <div ref={dotRef} className="pf-cursor-dot" aria-hidden="true" />
      <div ref={followerRef} className="pf-follower" aria-hidden="true">
        <span className="pf-follower-ring" />
        <span ref={tipRef} className="pf-follower-tip" />
      </div>
    </>
  );
}

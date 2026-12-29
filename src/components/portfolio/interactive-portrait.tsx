"use client";

import { useEffect, useRef } from "react";

interface InteractivePortraitProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * PORT-UI-001 optimized interactive portrait:
 * - Responsive WebP with a separate lossless silhouette for the tint.
 * - Dark-mode tint (#2037D5 @ 26%) fades on hover or 1050ms touch release; light mode stays natural.
 * - Zero React state updates per pointermove.
 * - Single rAF lerp loop with no competing CSS transition on transform.
 * - Cached bounding rect invalidated by ResizeObserver / scroll.
 */
export function InteractivePortrait({
  src,
  alt,
  width,
  height,
}: InteractivePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const subject = subjectRef.current;
    if (!container || !subject) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;
    let boundsDirty = true;
    let rect: DOMRect | null = null;
    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;

    function clearRevealTimer() {
      if (revealTimer !== null) {
        clearTimeout(revealTimer);
        revealTimer = null;
      }
    }

    function restoreTint() {
      clearRevealTimer();
      container?.classList.remove("is-revealed");
    }

    function onTouchDown(e: PointerEvent) {
      if (
        e.pointerType === "touch" &&
        document.documentElement.dataset.theme === "dark"
      ) {
        clearRevealTimer();
        container?.classList.add("is-revealed");
      }
    }

    function onTouchUp() {
      if (container?.classList.contains("is-revealed")) {
        clearRevealTimer();
        revealTimer = setTimeout(restoreTint, 1050);
      }
    }

    function invalidateBounds() {
      boundsDirty = true;
    }

    function readBounds(): DOMRect | null {
      if (!container) return null;
      if (boundsDirty || !rect) {
        rect = container.getBoundingClientRect();
        boundsDirty = false;
      }
      return rect;
    }

    function step() {
      rafId = 0;
      if (!subject || reducedMotion.matches || !finePointer.matches) {
        curX = 0;
        curY = 0;
        subject?.style.removeProperty("transform");
        return;
      }

      const ease = 0.16;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;

      if (
        Math.abs(targetX - curX) < 0.08 &&
        Math.abs(targetY - curY) < 0.08
      ) {
        curX = targetX;
        curY = targetY;
        if (curX === 0 && curY === 0) {
          subject.style.removeProperty("transform");
          return;
        }
        subject.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
        return;
      }

      subject.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(step);
    }

    function schedule() {
      if (!rafId && !reducedMotion.matches && finePointer.matches) {
        rafId = requestAnimationFrame(step);
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        reducedMotion.matches ||
        !finePointer.matches
      ) {
        return;
      }
      const r = readBounds();
      if (!r || !r.width || !r.height) return;
      targetX = Math.max(-5, Math.min(5, ((e.clientX - r.left) / r.width - 0.5) * 10));
      targetY = Math.max(-5, Math.min(5, ((e.clientY - r.top) / r.height - 0.5) * 10));
      schedule();
    }

    function resetParallax() {
      targetX = 0;
      targetY = 0;
      if (reducedMotion.matches) {
        curX = 0;
        curY = 0;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        subject?.style.removeProperty("transform");
        return;
      }
      schedule();
    }

    function onVisibilityChange() {
      if (document.hidden) {
        restoreTint();
        resetParallax();
      }
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(invalidateBounds)
        : null;
    resizeObserver?.observe(container);

    container.addEventListener("pointerdown", onTouchDown, { passive: true });
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", resetParallax, { passive: true });
    window.addEventListener("pointerup", onTouchUp, { passive: true });
    window.addEventListener("pointercancel", restoreTint);
    window.addEventListener("blur", restoreTint);
    window.addEventListener("scroll", invalidateBounds, { passive: true });
    window.addEventListener("resize", invalidateBounds, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", resetParallax);

    return () => {
      clearRevealTimer();
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      container.removeEventListener("pointerdown", onTouchDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", resetParallax);
      window.removeEventListener("pointerup", onTouchUp);
      window.removeEventListener("pointercancel", restoreTint);
      window.removeEventListener("blur", restoreTint);
      window.removeEventListener("scroll", invalidateBounds);
      window.removeEventListener("resize", invalidateBounds);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", resetParallax);
    };
  }, []);

  return (
    <div ref={containerRef} className="pf-portrait">
      <div className="pf-portrait-wash" aria-hidden="true" />
      <div className="pf-portrait-cut">
        <div ref={subjectRef} className="pf-portrait-subject">
          {/* Static variants avoid a runtime image transformation on the LCP path. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            srcSet={[180, 340, 480, 540, 680, 820, 1060]
              .map((size) => `/images/profile/portrait-${size}.webp ${size}w`)
              .join(", ")}
            sizes="(max-width: 720px) clamp(130px, 39.48vw, 171px), (max-width: 880px) 26.23vw, (max-width: 990px) calc(28.2vw - 4.7px), (max-width: 1130px) calc(29.17vw - 9.72px), 338px"
            fetchPriority="high"
            loading="eager"
            draggable={false}
            className="pf-portrait-img"
          />
          <span className="pf-portrait-veil" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

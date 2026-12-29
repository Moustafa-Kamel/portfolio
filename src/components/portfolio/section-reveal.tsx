"use client";

import { useEffect } from "react";

const content = [
  "main h2", "article h3", ".pf-stage", ".pf-feature-info > p",
  ".pf-stack ul", ".pf-about > div > p", ".pf-degree", ".pf-reach",
].join(", ");

const icons = ".pf-header svg, .pf-hero svg, .pf-details svg, .pf-badges svg, .pf-skill svg, .pf-degree svg, .pf-contact svg, .pf-footer svg";

export function SectionReveal() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver || !Element.prototype.animate) return;

    const running = new Set<Animation>();
    function play(el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
      if (reduced.matches) return;
      const animation = el.animate(frames, options);
      running.add(animation);
      animation.onfinish = animation.oncancel = () => running.delete(animation);
    }

    let initial = true;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (initial && boundingClientRect.top < window.innerHeight) {
          observer.unobserve(target);
          continue;
        }
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (target.contains(document.activeElement)) continue;
        const letters = target.querySelectorAll(".pf-glyph");
        if (letters.length) {
          letters.forEach((glyph, index) => {
            if (glyph.getAnimations().length) return;
            play(glyph, [
              { opacity: 0, transform: "translateY(.48em)" },
              { opacity: 1, transform: "translateY(0)" },
            ], {
              duration: 440,
              delay: Math.min(index * 18, 260),
              easing: "cubic-bezier(.18,.85,.26,1)",
              fill: "backwards",
            });
          });
        } else {
          play(target, [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: 420, easing: "cubic-bezier(.2,.78,.2,1)" });
        }
      }
      initial = false;
    });

    const arrivals = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.2) continue;
        arrivals.unobserve(target);
        play(target, [
          { opacity: 0.5, scale: 0.76, rotate: "-10deg" },
          { scale: 1.09, rotate: "3deg", offset: 0.7 },
          { opacity: 1, scale: 1, rotate: "0deg" },
        ], { duration: 480, delay: Math.min(order++ * 42, 260), easing: "ease-out", fill: "backwards" });
      }
    }, { threshold: 0.2 });

    document.querySelectorAll(content).forEach((el) => observer.observe(el));
    document.querySelectorAll(icons).forEach((el) => arrivals.observe(el));

    function triggerBounce(event: PointerEvent) {
      if (reduced.matches || !(event.target instanceof Element)) return;
      const glyph = event.target.closest<HTMLElement>(".pf-glyph");
      if (!glyph || glyph.classList.contains("is-active")) return;

      glyph.classList.add("is-active");
      glyph.getAnimations().forEach((animation) => animation.cancel());
      const lift = glyph.closest("[data-large]") ? "-0.19em" : "-0.22em";
      const anim = glyph.animate(
        [
          { transform: "translateY(0) scale(1)" },
          { transform: "translateY(0.035em) scale(1.08, 0.90)", offset: 0.09 },
          {
            transform: `translateY(${lift}) scale(0.95, 1.10) rotate(-4deg)`,
            offset: 0.34,
          },
          { transform: "translateY(0.035em) scale(1.07, 0.91)", offset: 0.56 },
          { transform: "translateY(-0.055em) scale(0.99, 1.035)", offset: 0.74 },
          { transform: "translateY(0) scale(1)" },
        ],
        { duration: 480, easing: "ease-out" }
      );
      const done = () => glyph.classList.remove("is-active");
      anim.finished.then(done, done);
    }

    function hover(event: PointerEvent) {
      if (event.pointerType !== "touch") triggerBounce(event);
    }

    function press(event: PointerEvent) {
      if (event.pointerType === "touch") triggerBounce(event);
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest("a, button, .pf-skill, .pf-degree, .pf-place, .pf-details li");
      control?.querySelectorAll("svg").forEach((icon) => {
        icon.getAnimations().forEach((animation) => {
          if (running.has(animation)) animation.cancel();
        });
        play(icon, [
          { scale: 1 }, { scale: 0.79, rotate: "-8deg" },
          { scale: 1.13 }, { scale: 1 },
        ], { duration: 340 });
      });
    }

    function cancel() {
      running.forEach((animation) => animation.cancel());
    }
    document.addEventListener("pointerover", hover, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    reduced.addEventListener("change", cancel);
    return () => {
      observer.disconnect();
      arrivals.disconnect();
      document.removeEventListener("pointerover", hover);
      document.removeEventListener("pointerdown", press);
      reduced.removeEventListener("change", cancel);
      cancel();
    };
  }, []);

  return null;
}

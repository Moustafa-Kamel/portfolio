"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import type { NavItem } from "@/types/portfolio";
import { BrandMark } from "./brand-mark";
import { RollText } from "./roll-text";
import { GitHubIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

interface SiteHeaderProps {
  brandName: string;
  items: readonly NavItem[];
  githubUrl: string;
  resumeUrl: string | null;
}

export function SiteHeader({ brandName, items, githubUrl, resumeUrl }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(items[0]?.href ?? "#home");
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateActive() {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 6;
      if (atBottom && items.length > 0) {
        setActiveHash(items[items.length - 1].href);
        return;
      }
      const threshold = Math.max(110, window.innerHeight * 0.35);
      let current = items[0]?.href ?? "#home";
      for (const item of items) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.href;
        }
      }
      setActiveHash(current);
    }

    function handleResize() {
      updateActive();
      if (window.innerWidth > 880) {
        setMenuOpen(false);
      }
    }

    if (window.scrollY > 0) updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", handleResize);
    };
  }, [items]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleFocusIn(e: FocusEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="pf-header">
      <div className="pf-wrap pf-bar">
        <a
          className="pf-brand pf-focus"
          href="#home"
          aria-label={`${brandName} home`}
        >
          <BrandMark />
          <span className="pf-brand-text">{brandName}</span>
        </a>

        <button
          ref={menuBtnRef}
          type="button"
          className="pf-menu-btn pf-focus"
          aria-controls="portfolio-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <i className="pf-menu-lines" aria-hidden="true" />
        </button>

        <nav
          id="portfolio-navigation"
          aria-label="Main"
          className={`pf-nav${menuOpen ? " is-open" : ""}`}
        >
          {items.map((item) => (
            <a
              key={item.href}
              data-nav="section"
              href={item.href}
              className="pf-focus"
              aria-current={activeHash === item.href ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <RollText text={item.label} />
            </a>
          ))}
          <a
            className="pf-mobile-git pf-focus"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <RollText text="GitHub" />
            <ArrowUpRight className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
          </a>
          {resumeUrl && (
            <a
              className="pf-mobile-cv pf-focus"
              href={resumeUrl}
              download
              onClick={() => setMenuOpen(false)}
            >
              <RollText text="Resume" />
              <Download className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
            </a>
          )}
        </nav>

        <div className="pf-quick">
          <ThemeToggle />
          <a
            className="pf-square pf-header-git pf-focus"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            data-cursor-tip="GitHub"
          >
            <GitHubIcon className="pf-icon" />
          </a>
          {resumeUrl && (
            <a className="pf-dark-btn pf-focus" href={resumeUrl} download>
              <RollText text="Resume" />
              <Download className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

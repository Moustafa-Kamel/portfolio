"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    let copied = false;

    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const target = document.getElementById("portfolio-email-text");
      if (target) {
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        try {
          copied = document.execCommand("copy");
          if (copied) sel?.removeAllRanges();
        } catch {
          copied = false;
        }
      }
    }

    setStatus(copied ? "copied" : "fallback");
    timerRef.current = setTimeout(() => setStatus("idle"), 2800);
  }

  return (
    <>
      <button
        type="button"
        className="pf-square pf-copy-btn pf-focus"
        aria-label={status === "copied" ? "Email copied" : "Copy email address"}
        title={status === "copied" ? "Email copied" : "Copy email address"}
        onClick={handleCopy}
      >
        {status === "copied" ? (
          <Check className="pf-icon" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Copy className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
      <span className="pf-copy-notice" role="status" aria-live="polite">
        {status === "copied"
          ? "Email copied"
          : status === "fallback"
            ? "Email selected — press Ctrl+C / ⌘C."
            : ""}
      </span>
    </>
  );
}

import { RollText } from "./roll-text";
import { ArrowUp } from "lucide-react";

export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="pf-wrap pf-footer">
      <span>© 2026 {name}</span>
      <a className="pf-focus" href="#home">
        <RollText text="Back to top" />
        <ArrowUp className="pf-icon" strokeWidth={1.8} aria-hidden="true" />
      </a>
    </footer>
  );
}

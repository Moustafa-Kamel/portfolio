export function BrandMark({ className = "pf-mk" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 46 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeWidth="5"
        d="M3 29V6l10 13L23 6v23M42 3 30 16l12 13"
      />
    </svg>
  );
}

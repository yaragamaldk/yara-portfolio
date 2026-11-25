/** Small inline icons for the case-study panels (stroke follows currentColor). */

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="24" height="24" fill="none" className={className}>
      <path
        d="M5 12h13M13 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronRight({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" width="20" height="20" fill="none" className={className}>
      <path d="M8 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

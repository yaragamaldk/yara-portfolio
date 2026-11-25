"use client";

import { useEffect, useId, useRef, useState } from "react";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type FilterBarProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** Optional item count per option, shown in the mobile dropdown. */
  counts?: Partial<Record<T, number>>;
  className?: string;
};

/**
 * Project filter.
 * Desktop (≥1024px): Figma "Audience toggle" — full-width pill bar with a yellow active row.
 * Mobile & tablet: one compact dropdown ("Showing  All work (4) ▾") so no option is ever
 * hidden off-screen (replaces the sideways-scrolling bar).
 */
export function FilterBar<T extends string>({ options, value, onChange, label, counts, className }: FilterBarProps<T>) {
  return (
    <div className={className}>
      <FilterDropdown options={options} value={value} onChange={onChange} label={label} counts={counts} />
      <div
        role="group"
        aria-label={label}
        className="hidden w-full items-center rounded-pill border border-line bg-surface-1 p-2 lg:flex"
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-pill px-7 py-3 type-ui-strong-s whitespace-nowrap transition-colors duration-500 ease-out-soft",
              value === option ? "bg-accent text-on-accent" : "text-fg-muted hover:text-fg",
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function FilterDropdown<T extends string>({
  options,
  value,
  onChange,
  label,
  counts,
}: Omit<FilterBarProps<T>, "className">) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const count = (o: T) => (counts?.[o] !== undefined ? ` (${counts[o]})` : "");

  // Close on outside tap or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative lg:hidden">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${value}`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-14 w-full items-center justify-between rounded-pill border border-line bg-surface-1 px-6 text-left transition-colors duration-300 hover:border-fg-subtle"
      >
        <span className="type-ui-strong-s whitespace-nowrap">
          <span className="text-fg-muted">Showing</span>
          <span className="ml-2 text-fg">{value}</span>
          <span className="text-fg-subtle">{count(value)}</span>
        </span>
        <Icon
          src={icons.angleSmallDown20Light}
          className={cn("transition-transform duration-300 ease-out-soft", open && "rotate-180")}
        />
      </button>

      <ul
        id={listId}
        role="listbox"
        aria-label={label}
        className={cn(
          "absolute inset-x-0 top-[calc(100%+8px)] z-30 flex flex-col gap-1 rounded-2xl border border-line bg-surface-2 p-2",
          "origin-top transition-[opacity,transform,visibility] duration-300 ease-out-soft",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        {/* Categories with nothing in them are left out so no choice leads to an empty list. */}
        {options
          .filter((o) => o === value || counts?.[o] !== 0)
          .map((option) => {
            const active = option === value;
            return (
              <li key={option} role="option" aria-selected={active}>
                <button
                  type="button"
                  tabIndex={open ? 0 : -1}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left type-ui-strong-s transition-colors duration-300",
                    active ? "bg-accent text-on-accent" : "text-fg hover:bg-surface-3",
                  )}
                >
                  <span>{option}</span>
                  {counts?.[option] !== undefined && (
                    <span className={cn("type-mono", active ? "text-on-accent" : "text-fg-subtle")}>
                      {String(counts[option]).padStart(2, "0")}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
      </ul>
    </div>
  );
}

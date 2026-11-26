"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { brand, icons } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { mainNav, routes, site } from "@/content/site";

/**
 * Figma component "Nav" (2063:21200).
 * Desktop: floating pill bar — logo · links · LET'S TALK.
 * Mobile: logo + yellow menu button that opens a full-screen menu (Menu=Open variant).
 */
export type NavWorld = "subrate" | "gov" | "sharedrobe" | "projecx" | "miran-hills" | "mr-home" | "layered" | "polo-avenue" | "dinova" | "amlakone" | "hse-solar" | "nile-fresh" | "petzania" | "doro" | "revenyu" | "esproses" | "jet" | "kidzonet" | "qaws";

/** Per-world wordmarks and the icons that sit on its accent buttons. Light worlds open the menu in studio colours. */
const worldNav: Record<NavWorld, { marks: readonly [string, string]; phone: string; burger: string; light: boolean }> = {
  subrate: {
    marks: [brand.wordmarkNavSubrate, brand.wordmarkNavMobileSubrate],
    phone: icons.phoneCall20Dark,
    burger: icons.menuBurger20Dark,
    light: false,
  },
  gov: {
    marks: [brand.wordmarkNavGov, brand.wordmarkNavMobileGov],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "miran-hills": {
    marks: [brand.wordmarkNavNavy, brand.wordmarkNavMobileNavy],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "mr-home": {
    marks: [brand.wordmarkNavCharcoal, brand.wordmarkNavMobileCharcoal],
    phone: icons.phoneCall20Dark,
    burger: icons.menuBurger20Dark,
    light: true,
  },
  layered: {
    marks: [brand.wordmarkNav, brand.wordmarkNavMobile],
    phone: icons.phoneCall20Burgundy,
    burger: icons.menuBurger20Burgundy,
    light: true,
  },
  "polo-avenue": {
    marks: [brand.wordmarkNavInk, brand.wordmarkNavMobileInk],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  dinova: {
    marks: [brand.wordmarkNavBlack, brand.wordmarkNavMobileBlack],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "amlakone": {
    marks: [brand.wordmarkNavAmlakone, brand.wordmarkNavMobileAmlakone],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "hse-solar": {
    marks: [brand.wordmarkNavHse, brand.wordmarkNavMobileHse],
    phone: icons.phoneCall20Ink2,
    burger: icons.menuBurger20Ink2,
    light: true,
  },
  "nile-fresh": {
    marks: [brand.wordmarkNavNile, brand.wordmarkNavMobileNile],
    phone: icons.phoneCall20Nile,
    burger: icons.menuBurger20Nile,
    light: true,
  },
  "petzania": {
    marks: [brand.wordmarkNavPetzania, brand.wordmarkNavMobilePetzania],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "doro": {
    marks: [brand.wordmarkNavDoro, brand.wordmarkNavMobileDoro],
    phone: icons.phoneCall20Cream,
    burger: icons.menuBurger20Cream,
    light: true,
  },
  "revenyu": {
    marks: [brand.wordmarkNavRevenyu, brand.wordmarkNavMobileRevenyu],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "esproses": {
    marks: [brand.wordmarkNavEsproses, brand.wordmarkNavMobileEsproses],
    phone: icons.phoneCall20Cream,
    burger: icons.menuBurger20Cream,
    light: true,
  },
  "jet": {
    marks: [brand.wordmarkNavJet, brand.wordmarkNavMobileJet],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "kidzonet": {
    marks: [brand.wordmarkNavKidzonet, brand.wordmarkNavMobileKidzonet],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  "qaws": {
    marks: [brand.wordmarkNavQaws, brand.wordmarkNavMobileQaws],
    phone: icons.phoneCall20White,
    burger: icons.menuBurger20White,
    light: true,
  },
  projecx: {
    marks: [brand.wordmarkNavProjecx, brand.wordmarkNavMobileProjecx],
    phone: icons.phoneCall20Dark,
    burger: icons.menuBurger20Dark,
    light: false,
  },
  sharedrobe: {
    marks: [brand.wordmarkNavSharedrobe, brand.wordmarkNavMobileSharedrobe],
    phone: icons.phoneCall20Lime,
    burger: icons.menuBurger20Lime,
    light: true,
  },
};

export function Nav({ world }: { world?: NavWorld } = {}) {
  const w = world ? worldNav[world] : null;
  const [wordmark, wordmarkMobile] = w ? w.marks : [brand.wordmarkNav, brand.wordmarkNavMobile];
  const onAccentLight = !!w?.light;
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Figma "Active" variant: the current page's label is yellow.
  const isActive = (href: string) => href !== routes.home && !href.includes("#") && pathname.startsWith(href);

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Hide the bar while scrolling down; bring it back the moment the visitor scrolls up.
  // It always shows near the top of the page, while the mobile menu is open, and when a link in it gets keyboard focus.
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - last;
        if (y < 80) {
          setHidden(false);
          last = y;
        } else if (Math.abs(delta) > 6) {
          setHidden(delta > 0);
          last = y;
        }
        setScrolled(true);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const tucked = hidden && !open;
  // Case-study rails and chip rows follow the nav up when it hides (see .cs-rail in globals.css).
  useEffect(() => {
    document.documentElement.dataset.nav = tucked ? "hidden" : "shown";
  }, [tucked]);

  return (
    <header
      className="pointer-events-none sticky top-0 z-40 px-5 pt-4 lg:pt-10"
      onFocusCapture={() => setHidden(false)}
      // Inline so it needs no new CSS. Shown = "none" (not translateY(0)) so the fixed mobile menu inside isn't trapped
      // by a transform. No style until the first scroll keeps the server-rendered HTML unchanged.
      style={
        scrolled
          ? {
              transform: tucked ? "translateY(calc(-100% - 8px))" : "none",
              transition: "transform 500ms var(--ease-out-soft)",
            }
          : undefined
      }
    >
      <nav
        aria-label="Main"
        className={cn(
          "m-nav-in pointer-events-auto mx-auto flex w-full max-w-[1024px] items-center justify-between rounded-nav bg-nav ring-1 ring-nav-line ring-inset",
          "py-2 pr-2 pl-5 lg:py-4 lg:pr-4 lg:pl-10",
        )}
      >
        <Link href={routes.home} aria-label={`${site.name} — home`} className="shrink-0">
          <Icon src={wordmark} width={64} height={41} className="-mt-px hidden lg:block" />
          <Icon src={wordmarkMobile} width={48} height={33} className="-mt-px lg:hidden" />
        </Link>

        <ul className="hidden items-center gap-11 lg:flex">
          {mainNav.map((item) => (
            <li key={item.label}>
              {/* Hover: the label lifts 4px and a yellow dot grows in beneath it. */}
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "group relative flex flex-col items-center type-label",
                  isActive(item.href) ? "text-nav-active" : "text-fg",
                )}
              >
                <span className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
                  {item.label}
                </span>
                <span
                  aria-hidden
                  className="absolute -bottom-1.5 size-1.5 scale-0 rounded-full bg-accent opacity-0 transition-[transform,opacity] duration-500 ease-out-soft group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button href={routes.contact} icon={w ? w.phone : icons.phoneCall20Dark}>
            LET&apos;S TALK
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex size-11 items-center justify-center rounded-[24px] bg-accent lg:hidden"
        >
          <Icon src={w ? w.burger : icons.menuBurger20Dark} />
        </button>
      </nav>

      {/* Light worlds open the menu in Yara's studio colours (data-world="studio" resets the tokens). */}
      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        isActive={isActive}
        wordmark={onAccentLight ? brand.wordmarkNavMobile : wordmarkMobile}
        studio={onAccentLight}
      />
    </header>
  );
}

function MobileMenu({
  open,
  onClose,
  isActive,
  wordmark,
  studio,
}: {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
  wordmark: string;
  studio?: boolean;
}) {
  return (
    <div
      id="mobile-menu"
      data-world={studio ? "studio" : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className={cn(
        "pointer-events-auto fixed inset-0 z-50 flex flex-col overflow-y-auto bg-page px-5 pt-4 pb-8 lg:hidden",
        "transition-[opacity,visibility] duration-500 ease-out-soft",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <div className="flex w-full items-center justify-between rounded-nav bg-nav py-2 pr-2 pl-5">
        <Link href={routes.home} onClick={onClose} aria-label={`${site.name} — home`}>
          <Icon src={wordmark} width={48} height={33} className="-mt-px" />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex size-11 items-center justify-center rounded-[24px] bg-accent"
        >
          <Icon src={icons.cross20Dark} />
        </button>
      </div>

      <ul className="mt-10 flex flex-col">
        {mainNav.map((item, i) => {
          // Figma "Menu=Open" × "Active=<page>": the current page's number, label and arrow turn yellow.
          const active = isActive(item.href);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                // 104px rows like Figma: the 1px divider sits inside the bottom padding.
                className="group flex items-center gap-4 border-b border-surface-3 pt-4 pb-[15px]"
                tabIndex={open ? 0 : -1}
              >
                <span className={cn("type-mono", active ? "text-accent" : "text-fg-muted")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={cn("flex-1 type-h1", active ? "text-accent" : "text-fg")}>{item.label}</span>
                <Icon
                  src={active ? icons.diagonalArrow24Accent : icons.diagonalArrow24Light}
                  size={24}
                  className="transition-transform duration-500 ease-out-soft group-active:translate-x-0.5 group-active:-translate-y-0.5"
                />
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-1 flex-col pt-6">
        <p className="w-fit origin-left rotate-[4deg] type-note text-accent">where to next?</p>
      </div>

      <Button href={routes.contact} icon={icons.phoneCall20Dark} block spread className="mt-6">
        LET&apos;S TALK
      </Button>

      <div className="mt-8 flex flex-col gap-3">
        <p className="type-mono text-fg-muted">SAY HI</p>
        <a href={`mailto:${site.email}`} className="type-body text-fg underline">
          {site.email}
        </a>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {/* Only profiles with a real URL; placeholders ("#") stay hidden until they're filled in. */}
          {site.socials
            .filter((s) => s.href !== "#")
            .map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 type-mono text-fg-muted"
                >
                  {s.label.toUpperCase()}
                  <Icon src={icons.diagonalArrow16Muted} size={16} />
                </a>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

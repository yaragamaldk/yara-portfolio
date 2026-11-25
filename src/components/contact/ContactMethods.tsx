"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { Tag } from "@/components/ui/Tag";
import { contactPage } from "@/content/contact";
import { icons } from "@/lib/assets";
import { cn } from "@/lib/cn";

/** Hover state shared by the little action pills (Copy / Book / Open). */
const actionClass =
  "group/action inline-flex shrink-0 rounded-pill [&>span]:transition-colors [&>span]:duration-500 hover:[&>span]:border-fg-subtle hover:[&>span]:bg-surface-3";

function Method({
  icon,
  label,
  value,
  action,
}: {
  icon: string;
  label: string;
  value: string;
  action?: React.ReactNode;
}) {
  return (
    <li className="flex items-center gap-4 rounded-2xl bg-surface-2 p-5">
      {/* Figma "Icon tile" (2101:18080) */}
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-1">
        <Icon src={icon} />
      </span>
      <div className="flex min-w-0 grow flex-col gap-2">
        <p className="type-mono-s text-fg-muted">{label}</p>
        {/* Let long addresses wrap after "@" or "/" (like Figma) instead of mid-word. */}
        <p className="type-ui-strong-m break-words text-fg">{value.replace(/([@/])(?=.)/g, "$1\u200B")}</p>
      </div>
      {action}
    </li>
  );
}

/** Figma "Contact methods" — email (copy), booking, LinkedIn, location. */
export function ContactMethods({ booking }: { booking: { label: string; value: string; icon: string } }) {
  const { methods } = contactPage;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(methods.email.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${methods.email.value}`;
    }
  };

  return (
    <div className="flex flex-col gap-4 lg:w-[416px] lg:shrink-0">
      <ul className="flex flex-col gap-4">
        <Method
          icon={icons.envelope20Accent}
          label={methods.email.label}
          value={methods.email.value}
          action={
            <button type="button" onClick={copyEmail} className={actionClass} aria-live="polite">
              <Tag size="m" className={cn(copied && "border-accent text-accent")}>
                {copied ? methods.email.copied : methods.email.action}
                <Icon src={icons.copy14Light} size={14} />
              </Tag>
            </button>
          }
        />
        <Method
          icon={booking.icon}
          label={booking.label}
          value={booking.value}
          action={
            <SmartLink href={methods.bookingAction.href} className={actionClass}>
              <Tag size="m">
                {methods.bookingAction.label}
                <Icon src={icons.calendar14Light} size={14} />
              </Tag>
            </SmartLink>
          }
        />
        <Method
          icon={icons.link20Accent}
          label={methods.linkedIn.label}
          value={methods.linkedIn.value}
          action={
            <SmartLink href={methods.linkedIn.href} className={actionClass}>
              <Tag size="m">
                {methods.linkedIn.action}
                <Icon
                  src={icons.arrowSmallRight14Light}
                  size={14}
                  className="transition-transform duration-500 ease-out-soft group-hover/action:translate-x-0.5"
                />
              </Tag>
            </SmartLink>
          }
        />
        <Method icon={icons.mapMarker20Accent} label={methods.location.label} value={methods.location.value} />
      </ul>
      <Tag size="m" tone="outline" className="w-fit">
        {methods.availability}
      </Tag>
    </div>
  );
}

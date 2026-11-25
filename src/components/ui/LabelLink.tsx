import { cn } from "@/lib/cn";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

/** Figma "Label + icon" — text link with a trailing arrow (e.g. READ MY STORY →). */
export function LabelLink({
  href,
  children,
  icon,
  iconSize = 20,
  gap = "gap-2",
  className,
}: {
  href: string;
  children: React.ReactNode;
  icon: string;
  iconSize?: number;
  /** Space between label and icon (Figma: 8px, 4px on the yellow partner card). */
  gap?: string;
  className?: string;
}) {
  return (
    <SmartLink href={href} className={cn("group inline-flex items-center whitespace-nowrap", gap, className)}>
      <span>{children}</span>
      <Icon
        src={icon}
        size={iconSize}
        className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1"
      />
    </SmartLink>
  );
}

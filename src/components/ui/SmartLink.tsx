import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type SmartLinkProps = ComponentPropsWithoutRef<"a"> & { href: string };

/**
 * Internal paths use next/link; external, mailto and file links use a plain
 * anchor (external ones open in a new tab).
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  const isExternal = /^https?:\/\//.test(href);
  const isPlain = isExternal || href.startsWith("mailto:") || href.startsWith("tel:") || rest.download !== undefined;

  if (isPlain) {
    return (
      <a href={href} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

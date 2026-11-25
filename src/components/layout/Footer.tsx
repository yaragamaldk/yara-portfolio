import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { brand, icons } from "@/lib/assets";
import { routes, site } from "@/content/site";

const columns = [
  {
    title: "SITEMAP",
    links: [
      { label: "Home", href: routes.home },
      { label: "Work", href: routes.work },
      { label: "Services", href: routes.services },
      { label: "About", href: routes.about },
      { label: "Contact", href: routes.contact },
    ],
  },
  {
    // Links jump to the matching section / card on /work.
    // TODO(confirm): "Real estate" has no section of its own — it lands on the Websites list.
    title: "WORK",
    links: [
      { label: "Dashboards & SaaS", href: `${routes.work}#dashboards-saas` },
      { label: "E-commerce", href: `${routes.work}#e-commerce` },
      { label: "Real estate", href: `${routes.work}#websites` },
      { label: "Government", href: `${routes.work}#government-platform` },
    ],
  },
  {
    title: "CONNECT",
    links: [...site.socials, { label: "Email", href: `mailto:${site.email}` }],
  },
];

/** Figma component "Footer" (2063:21322). */
export function Footer() {
  return (
    <footer className="bg-page">
      <div className="container-page flex flex-col gap-8 pt-12 pb-8 lg:gap-12 lg:pt-16 lg:pb-12">
        {/* Mobile (Figma 2063:21735): 32px between the intro and the columns, and between wrapped column rows. */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-4">
            <Link href={routes.home} aria-label={`${site.name} — home`} className="w-fit">
              <Icon
                src={brand.wordmarkFooter}
                width={244}
                height={153}
                className="-mt-px h-[93px] w-[148px] lg:h-[153px] lg:w-[244px]"
              />
            </Link>
            <p className="type-body-s text-fg-muted lg:whitespace-nowrap">
              Product &amp; UX/UI designer based in {site.location} —<br className="hidden lg:block" /> designing for
              teams in the Gulf and worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-8 lg:flex-nowrap lg:gap-12">
            {columns.map((col) => (
              <div key={col.title} className="flex w-[160px] flex-col gap-3 lg:w-[144px]">
                <p className="type-label-s text-fg-muted">{col.title}</p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="block type-ui-xs whitespace-nowrap text-fg transition-colors hover:text-accent lg:type-ui-m"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <hr className="h-px border-0 bg-surface-3" />

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <p className="type-ui-xs text-fg-muted">
            © {new Date().getFullYear()} {site.name}. Designed by Yara · Developed with{" "}
            <a
              href={site.partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {site.partner.name}
            </a>
            .
          </p>
          <a
            href="#top"
            className="group inline-flex w-fit items-center gap-2 self-end type-label-s text-fg lg:self-auto"
          >
            BACK TO TOP
            <Icon
              src={icons.arrowUp20Light}
              className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { Tag } from "@/components/ui/Tag";
import { servicesPage } from "@/content/services";
import { icons } from "@/lib/assets";

/**
 * Figma "Service list" — desktop 2006:14102. One card per service:
 * number, title, pitch and "best for" on the left; deliverables, sectors and
 * the projects it shows up in on the right.
 */
export function ServiceList() {
  const { services, labels } = servicesPage;
  return (
    <div className="container-page pb-20 lg:pb-[120px]">
      <ol className="flex flex-col gap-6 lg:gap-10">
        {services.map((service, i) => (
          <li
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            data-reveal
            className="flex scroll-mt-28 flex-col gap-6 rounded-2xl bg-surface-2 p-5 lg:flex-row lg:items-start lg:gap-12 lg:rounded-3xl lg:p-10"
          >
            {/* Pitch */}
            <div className="flex flex-col gap-4 lg:w-[400px] lg:shrink-0">
              <p aria-hidden className="type-h1 text-accent lg:type-display-s">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 id={`${service.id}-title`} className="type-h3 text-fg lg:type-h1 lg:whitespace-pre-line">
                {service.title}
              </h2>
              <p className="type-body text-fg-muted">{service.summary}</p>
              <div className="flex flex-col gap-2">
                <p className="type-mono-s text-accent">{labels.bestFor}</p>
                <p className="type-ui-strong-m text-fg">{service.bestFor}</p>
              </div>
            </div>

            {/* Deliverables */}
            <div className="flex flex-col gap-4 rounded-2xl bg-surface-1 p-7 lg:grow">
              <h3 className="type-mono text-fg-muted">{labels.deliverables}</h3>
              <ul className="flex flex-col gap-4">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent">
                      <Icon src={icons.check12Dark} size={12} />
                    </span>
                    <span className="type-ui-strong-m text-fg">{item}</span>
                  </li>
                ))}
              </ul>

              <hr className="h-px border-0 bg-surface-3" />

              <div className="flex flex-wrap items-center gap-2">
                <h3 className="type-mono-s text-fg-muted">{labels.sectors}</h3>
                <ul className="contents">
                  {service.sectors.map((sector) => (
                    <li key={sector}>
                      <Tag>{sector}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

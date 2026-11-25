import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { servicesPage } from "@/content/services";
import { icons } from "@/lib/assets";

/** Figma "Page header" — desktop 2006:14087. Jump links scroll to each service. */
export function ServicesHeader() {
  const { header, services } = servicesPage;
  return (
    <header className="container-page pt-12 pb-10 lg:pt-24 lg:pb-16">
      <div data-reveal className="flex flex-col gap-4 lg:gap-6">
        <p className="type-mono text-fg-muted">{header.eyebrow}</p>
        <h1 className="type-display-s text-fg lg:type-display-xl">{header.title}</h1>
        <p className="type-body text-fg-muted lg:w-[700px] lg:type-body-l">{header.intro}</p>

        <nav aria-label="Services on this page">
          <ul className="flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.id}>
                <a href={`#${service.id}`} className="group block rounded-pill">
                  <Tag
                    size="xl"
                    className="transition-colors duration-500 ease-out-soft group-hover:border-fg-subtle group-hover:bg-surface-3"
                  >
                    {service.jump}
                    <Icon
                      src={icons.arrowSmallDown14Light}
                      size={14}
                      className="transition-transform duration-500 ease-out-soft group-hover:translate-y-0.5"
                    />
                  </Tag>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

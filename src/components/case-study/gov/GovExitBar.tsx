import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";

/** Figma "Exit — leaving the Government Platform": the last olive strip, back to All work. */
export function GovExitBar({ title, button }: { title: string; button: string }) {
  return (
    <div className="bg-gv-gold">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-zain text-[24px] leading-8 font-extrabold text-white lg:text-[32px] lg:leading-10">{title}</p>
        <SmartLink
          href={routes.work}
          className="group flex w-fit items-center gap-2 rounded-pill bg-white px-5 py-3 type-label text-gv-ink"
        >
          <Icon
            src={icons.arrowRight20GovInk}
            className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5"
          />
          {button}
        </SmartLink>
      </div>
    </div>
  );
}

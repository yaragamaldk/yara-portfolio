import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";

/** Figma "Exit — leaving PROJECX": the lime strip in braces, back to All work. */
export function PxExitBar({ title, button }: { title: string; button: string }) {
  return (
    <div className="bg-px-lime">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-px text-[22px] leading-8 font-semibold text-black lg:text-[32px] lg:leading-10">{title}</p>
        <SmartLink href={routes.work} className="group flex w-fit items-center gap-2 rounded-pill bg-black px-5 py-3 type-label text-px-lime">
          <Icon src={icons.arrowRight20Px} className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5" />
          {button}
        </SmartLink>
      </div>
    </div>
  );
}

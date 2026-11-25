import { Icon } from "@/components/ui/Icon";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/content/site";
import { icons } from "@/lib/assets";

/** Figma "Exit — leaving Sharedrobe": the last lime strip, back to All work. */
export function SdExitBar({ title, button }: { title: string; button: string }) {
  return (
    <div className="bg-sd-lime">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-16 lg:py-8">
        <p className="font-cs-wide text-[20px] leading-7 text-sd-pine lg:text-[28px] lg:leading-9">{title}</p>
        <SmartLink
          href={routes.work}
          className="group flex w-fit items-center gap-2 rounded-pill bg-sd-pine px-5 py-3 type-label text-sd-lime"
        >
          <Icon
            src={icons.arrowRight20Lime}
            className="rotate-180 transition-transform duration-500 ease-out-soft group-hover:-translate-x-0.5"
          />
          {button}
        </SmartLink>
      </div>
    </div>
  );
}

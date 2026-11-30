import Image from "next/image";
import { cn } from "@/lib/utils";
import type { FlagshipScreen } from "@/types";

interface PhoneFrameProps {
  /** One screen, or two that crossfade (the second shows when an ancestor sets data-screen="b"). */
  screens: FlagshipScreen[];
  sizes: string;
  priority?: boolean;
  /** Set when the frame is purely decorative (its parent is aria-hidden). */
  decorative?: boolean;
  className?: string;
}

/* A phone bezel around real 390px mobile captures of a live site. */
export function PhoneFrame({ screens, sizes, priority, decorative, className }: PhoneFrameProps) {
  return (
    <div className={cn("hx-phone", className)}>
      <div className="hx-scr">
        {screens.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={decorative ? "" : s.alt}
            fill
            sizes={sizes}
            priority={priority && i === 0}
            className={cn("hx-scr-img", i === 1 && "hx-scr-b")}
          />
        ))}
      </div>
    </div>
  );
}

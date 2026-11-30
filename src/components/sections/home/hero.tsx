import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { flagships } from "@/data/flagships";
import { PhoneFrame } from "./phone-frame";

/* Hero: the three flagship phones fan out behind an oversized condensed
   headline, so the work is the first thing a phone visitor sees. The center
   phone is SAM.gov Hunter (LCP image, priority). */
export function Hero() {
  const [sam, calloway, islandview] = flagships;
  const fan = [
    { f: calloway, cls: "p1" },
    { f: sam, cls: "p2" },
    { f: islandview, cls: "p3" },
  ];

  return (
    <section className="hx-hero" aria-labelledby="hero-title">
      <div className="hx-fan" aria-hidden="true">
        {fan.map(({ f, cls }) => (
          <PhoneFrame
            key={f.id}
            className={cls}
            screens={[f.screens[0]]}
            sizes="(min-width: 1024px) 262px, 158px"
            priority={cls === "p2"}
            decorative
          />
        ))}
      </div>

      <div className="wrap hx-hero-copy">
        <h1 id="hero-title" className="display hx-h1">
          Sites that <span className="hx-stroke">move</span>{" "}
          <span className="grad-text">people.</span>
        </h1>
        <p className="hx-lede">
          Custom websites and web apps from Michigan. Recent builds: a federal-contracting
          platform, a state house campaign, and a Detroit neighborhood hub.
        </p>
        <div className="hx-ctas" id="hero-ctas">
          <Link href="/intake" className="btn btn-primary hx-btn">
            Start a project
          </Link>
          <Link href="/schedule" className="btn btn-ghost hx-btn">
            <Icon name="calendar" size={18} />
            Book a call
          </Link>
        </div>
      </div>
    </section>
  );
}

import { createMetadata } from "@/lib/metadata";
import { flagships } from "@/data/flagships";
import { projects } from "@/data/projects";
import { moreWorkIds } from "@/data/home";
import { Hero } from "@/components/sections/home/hero";
import { ClientMarquee } from "@/components/sections/home/client-marquee";
import { FlagshipChapters } from "@/components/sections/home/flagship-chapters";
import { MoreWork } from "@/components/sections/home/more-work";
import {
  HomeStats,
  HomeServices,
  HomeProcess,
  HomeTrust,
} from "@/components/sections/home/home-info";
import { ContactBand } from "@/components/sections/home/contact-band";
import { MobileDock } from "@/components/sections/home/mobile-dock";
import "@/components/sections/home/home.css";

export const metadata = createMetadata({
  title: "Custom Web Development",
  description:
    "JG Services LLC builds custom websites and web apps from Michigan: a federal-contracting platform, a state house campaign, a Detroit neighborhood hub, and more.",
  path: "/",
});

export default function HomePage() {
  const more = moreWorkIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p) => p !== undefined);
  const names = [...flagships.map((f) => f.name), ...more.map((p) => p.title)];

  return (
    <div className="hx-home">
      <Hero />
      <ClientMarquee names={names} />
      <section className="hx-work-intro hx-solid" id="work" aria-labelledby="work-title">
        <div className="wrap hx-sec-head">
          <h2 id="work-title" className="display hx-h2">
            Three builds, <br />
            up close.
          </h2>
          <p>
            Scroll each one. The phone stays put while the story moves past it, and the page
            takes on that client&apos;s colors.
          </p>
        </div>
      </section>
      <FlagshipChapters items={flagships} />
      <MoreWork items={more} />
      <HomeStats />
      <HomeServices />
      <HomeProcess />
      <HomeTrust />
      <ContactBand />
      <MobileDock />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { siteConfig } from "../../../../site.config";

/**
 * Thumb-reach action bar for phones (hidden at >= 1024px by CSS).
 * It stays out of the way while the hero buttons are on screen, and again
 * once the closing contact band is reached (so it never covers the footer).
 * It starts hidden: it only repeats actions that are already on the page.
 */
export function MobileDock() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("hero-ctas");
    const contact = document.getElementById("contact-band");
    if (!hero || !contact || !("IntersectionObserver" in window)) {
      return;
    }
    let heroIn = true;
    let contactReached = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroIn = e.isIntersecting;
        if (e.target === contact) contactReached = e.isIntersecting || e.boundingClientRect.top < 0;
      }
      setHidden(heroIn || contactReached);
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn("hx-dock", hidden && "away")}
      role="region"
      aria-label="Quick actions"
      aria-hidden={hidden}
      inert={hidden}
    >
      <Link href="/intake" className="btn btn-primary hx-btn">
        Start a project
      </Link>
      <Link href="/schedule" className="btn btn-ghost hx-btn hx-dock-sq" aria-label="Book a call">
        <Icon name="calendar" size={20} />
      </Link>
      <a href={siteConfig.phoneHref} className="btn btn-ghost hx-btn hx-dock-sq" aria-label={`Call ${siteConfig.phone}`}>
        <Icon name="call" size={20} />
      </a>
    </div>
  );
}

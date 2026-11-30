"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icons";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";
import type { Flagship } from "@/types";
import { PhoneFrame } from "./phone-frame";

type Screen = "a" | "b";

/* Each panel says which of the two phone screens it pairs with. */
const PANEL_SCREENS: Screen[] = ["a", "b", "a"];

/**
 * Flagship case studies as pinned-phone chapters. The phone stays sticky
 * while three story cards scroll past it; the card crossing the middle of
 * the viewport is highlighted and swaps the phone's screen, and the page
 * recolors to that client's palette (opacity crossfade of fixed tint layers).
 *
 * Without JS every card renders at full strength on the default screen,
 * so nothing is hidden. All motion is transform/opacity and the global
 * reduced-motion rule flattens it.
 */
export function FlagshipChapters({ items }: { items: Flagship[] }) {
  const mounted = useMounted();
  const [active, setActive] = useState<string | null>(null);
  const [screens, setScreens] = useState<Record<string, Screen>>({});
  const [onCard, setOnCard] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const chapterIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.ch ?? null;
          if (e.isIntersecting) setActive(id);
          else setActive((cur) => (cur === id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    /* The "reading band" differs per layout: on phones the cards sit low on
       screen under the pinned phone; on desktop they sit beside it. Rebuild
       the observer whenever the breakpoint flips (resize, rotation). */
    const mql = window.matchMedia("(min-width: 1024px)");
    let cardIO: IntersectionObserver | null = null;
    const buildCardIO = () => {
      cardIO?.disconnect();
      cardIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            const ch = el.dataset.ch;
            const screen = el.dataset.screen as Screen | undefined;
            setOnCard(el.dataset.key ?? null);
            if (ch && screen) setScreens((s) => (s[ch] === screen ? s : { ...s, [ch]: screen }));
          }
        },
        { rootMargin: mql.matches ? "-30% 0px -30% 0px" : "-56% 0px -12% 0px" },
      );
      root.querySelectorAll<HTMLElement>(".hx-card").forEach((el) => cardIO?.observe(el));
    };
    buildCardIO();
    mql.addEventListener("change", buildCardIO);

    root.querySelectorAll<HTMLElement>("[data-ch].hx-chapter").forEach((el) => chapterIO.observe(el));
    return () => {
      chapterIO.disconnect();
      cardIO?.disconnect();
      mql.removeEventListener("change", buildCardIO);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("hx-chapters", mounted && "is-live")}>
      <div className="hx-tints" aria-hidden="true">
        {items.map((f) => (
          <div
            key={f.id}
            className={cn("hx-tint", active === f.id && "on")}
            style={{ background: f.palette.bg }}
          />
        ))}
      </div>

      {items.map((f, ci) => {
        const vars = { "--accent": f.palette.accent } as CSSProperties;
        const key = (pi: number) => `${f.id}-${pi}`;
        return (
          <section
            key={f.id}
            className="hx-chapter"
            data-ch={f.id}
            data-screen={screens[f.id] ?? "a"}
            style={vars}
            aria-labelledby={`ch-${f.id}`}
          >
            <div className="hx-stage">
              <div className="hx-ghost display" aria-hidden="true">
                {f.ghost}
              </div>
              <div className="hx-count" aria-hidden="true">
                {ci + 1} of {items.length}
              </div>
              <PhoneFrame
                className="hx-stage-phone"
                screens={f.screens}
                sizes="(min-width: 1024px) 330px, 40vw"
              />
            </div>

            <div className="hx-panels">
              {PANEL_SCREENS.map((screen, pi) => (
                <div key={pi} className={cn("hx-panel", onCard === key(pi) && "on")}>
                  <div
                    className="hx-card"
                    data-ch={f.id}
                    data-screen={screen}
                    data-key={key(pi)}
                  >
                    {pi === 0 && (
                      <>
                        <span className="hx-kind">{f.kind}</span>
                        <h3 id={`ch-${f.id}`} className="display hx-card-title">
                          {f.name}
                        </h3>
                        <p>{f.problem}</p>
                      </>
                    )}
                    {pi === 1 && (
                      <>
                        <h4 className="hx-card-sub">{f.builtLabel ?? "What I built"}</h4>
                        <p>{f.built}</p>
                        <ul className="hx-chips">
                          {f.chips.map((c) => (
                            <li key={c}>
                              <Icon name="check" size={15} sw={2.4} />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {pi === 2 && (
                      <>
                        <div className="display hx-bigstat">{f.stat.value}</div>
                        <p>{f.stat.label}</p>
                        <a
                          className="hx-live"
                          href={f.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>
                            Visit live site
                            <small>{f.host}</small>
                          </span>
                          <span className="sr-only"> (opens in a new tab)</span>
                          <Icon name="ext" size={20} />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

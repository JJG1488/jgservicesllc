import Image from "next/image";
import type { Project } from "@/types";

/* Secondary builds: a swipe strip on phones, a three-up grid on desktop. */
export function MoreWork({ items }: { items: Project[] }) {
  return (
    <section className="hx-sec hx-solid" aria-labelledby="more-title">
      <div className="wrap">
        <h2 id="more-title" className="display hx-h2-sm">
          More in production
        </h2>
        <ul className="hx-strip" aria-label="More projects">
          {items.map((p) => (
            <li key={p.id}>
              <a className="hx-tile" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                <div className={p.image ? "hx-tile-shot" : "hx-tile-shot ph"}>
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={`${p.title} homepage`}
                      fill
                      sizes="(min-width: 1024px) 380px, 82vw"
                    />
                  ) : (
                    <span className="mono">{p.title}</span>
                  )}
                </div>
                <b>{p.title}</b>
                <em>{p.description}</em>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

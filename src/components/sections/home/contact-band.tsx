import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { siteConfig } from "../../../../site.config";

/* Closing call to action on the brand gradient. */
export function ContactBand() {
  return (
    <section className="hx-contact" id="contact-band" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display hx-contact-h">
          Your site is next.
        </h2>
        <p>Tell me what you&apos;re building. You&apos;ll get a scoped plan and a fixed quote within a week.</p>
        <div className="hx-contact-actions" id="contact-ctas">
          <Link href="/intake" className="btn hx-btn hx-btn-ink">
            Start a project
            <Icon name="arrow" size={18} className="arrow" />
          </Link>
          <Link href="/schedule" className="btn hx-btn hx-btn-glass">
            <Icon name="calendar" size={18} />
            Book a call
          </Link>
        </div>
        <div className="hx-contact-rows">
          <a href={siteConfig.phoneHref}>
            <Icon name="call" size={20} />
            {siteConfig.phone}
          </a>
          <a href={`mailto:${siteConfig.email}`}>
            <Icon name="mail" size={20} />
            {siteConfig.email}
          </a>
        </div>
      </div>
    </section>
  );
}

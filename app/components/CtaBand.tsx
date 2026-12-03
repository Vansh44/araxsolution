import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "../lib/site";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <svg className="cta-band__rings" viewBox="0 0 520 520" aria-hidden>
        <g className="art-tele">
          <circle
            className="art-ring art-ring--faint"
            cx={260}
            cy={260}
            r={250}
          />
          <circle
            className="art-ring art-ring--faint"
            cx={260}
            cy={260}
            r={180}
          />
          <circle
            className="art-ring art-ring--faint"
            cx={260}
            cy={260}
            r={110}
          />
          <circle className="art-ring" cx={260} cy={260} r={44} />
          <circle className="art-node" cx={260} cy={260} r={7} />
        </g>
      </svg>

      <div className="container cta-band__inner">
        <div data-reveal>
          <h2 className="h2">Ready to streamline your delivery?</h2>
          <p className="cta-band__text">
            Whether you need end-to-end project execution or flexible
            resourcing, we are ready to assist. Tell us about your project and
            we will be in touch within one business day.
          </p>
          <Link href="/contact" className="btn btn--light">
            Tell us about your project
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>

        <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <p className="cta-band__label">Reach us directly</p>
          <a className="contact-line" href={site.phone.href}>
            <Phone size={18} strokeWidth={1.6} />
            {site.phone.label}
          </a>
          <a className="contact-line" href={site.email.href}>
            <Mail size={18} strokeWidth={1.6} />
            {site.email.label}
          </a>
          <p className="contact-line contact-line--static">
            <MapPin size={18} strokeWidth={1.6} />
            {site.location}
          </p>
        </div>
      </div>
    </section>
  );
}

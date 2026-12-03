import Link from "next/link";
import BrandMark from "./BrandMark";
import { navLinks, site } from "../lib/site";

const services = [
  "Project Management",
  "SCADA & Control Systems",
  "Automation",
  "Technical Support",
  "Document Control",
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <BrandMark />
            <p className="footer-tagline">{site.tagline}</p>
            <p className="footer-legal">
              {site.legal}
              <br />
              ABN: {site.abn}
            </p>
          </div>

          <div>
            <p className="footer-heading">Company</p>
            <ul className="footer-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-heading">Services</p>
            <ul className="footer-list">
              {services.map((service) => (
                <li key={service}>
                  <Link href="/what-we-do">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <p className="footer-heading">Get in touch</p>
            <ul className="footer-list">
              <li>
                <a href={site.phone.href}>{site.phone.label}</a>
              </li>
              <li>
                <a href={site.email.href}>{site.email.label}</a>
              </li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.legal}. All rights reserved.
          </span>
          <span className="footer-bottom__tag">
            Australian-Based · Technology Focused
          </span>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { AddressBlock } from "@/components/AddressBlock";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Ajax Fitness</p>
          <p className="muted">
            A full gym in Aspen for anyone who wants to stay strong, move
            well, and recover properly.
          </p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <p>
            <AddressBlock />
          </p>
          <p>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Hours</p>
          <p>Open {site.hours.access}, 365 days a year.</p>
          <p className="muted">Front desk hours may differ.</p>
        </div>
        <div>
          <p className="footer-label">More</p>
          <p>
            <Link href="/hours">Hours</Link>
          </p>
          <p>
            <Link href="/visiting">Visiting Aspen</Link>
          </p>
          <p>
            <Link href="/about">About</Link>
          </p>
          <p>
            <Link href="/recovery">Recovery</Link>
          </p>
          <p>
            <Link href="/personal-training">Personal training</Link>
          </p>
          <p>
            <Link href="/join">Join</Link>
          </p>
          <p>
            <Link href="/tour">Request a walkthrough</Link>
          </p>
          <p>
            <Link href="/contact">Contact</Link>
          </p>
          <p>
            <Link href="/privacy-policy">Privacy policy</Link>
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Ajax Fitness · Aspen, Colorado</p>
      </div>
    </footer>
  );
}

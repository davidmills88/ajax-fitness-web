import Link from "next/link";
import { site } from "@/lib/site";

/** Phone-only bar so the two ways to reach us are always one tap away. */
export function MobileCta() {
  return (
    <div className="mobile-cta">
      <a className="button" href={site.phoneHref}>
        Call
      </a>
      <Link className="button button-outline" href="/contact">
        Send a note
      </Link>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { GlmEmbed } from "@/components/GlmEmbed";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/tour" },
  title: "Book a Gym Tour in Aspen",
  description:
    "Come for a walkthrough of Ajax Fitness in Aspen. See the floor and meet the team. Call (970) 670-8974 or request a time.",
};

export default function TourPage() {
  return (
    <section className="section page-hero">
      <div className="container split">
        <div className="narrow">
          <p className="eyebrow">Visit the gym</p>
          <h1>Come for a walkthrough</h1>
          <p className="lede">
            See the gym, meet the team, and decide if Ajax fits. Fastest is a
            call: <a href={site.phoneHref}>{site.phoneDisplay}</a>. Or send the form below with a day and time that suits, and we’ll get back to you to confirm.
          </p>
          {site.glm.tourCalendarEnabled ? (
            <GlmEmbed
              kind="booking"
              id={site.glm.tourCalendarId}
              title="Book a walkthrough"
              height={760}
            />
          ) : (
            <GlmEmbed
              kind="form"
              id={site.glm.websiteFormId}
              title="Request a walkthrough"
            />
          )}
          <p>
            Looking at membership instead? <Link href="/pricing">See pricing</Link>
            .
          </p>
        </div>
        <aside className="visit-stack">
          <div className="panel">
            <p className="eyebrow">Find us</p>
            <p>
              Ajax Fitness in Aspen.{" "}
              <Link href="/contact">Address on Contact</Link>.
            </p>
            <p className="muted">
              Open every day, {site.hours.access}.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

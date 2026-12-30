import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CallToJoin } from "@/components/CallToJoin";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { placeholders } from "@/lib/placeholders";
import { site } from "@/lib/site";
import { trainers } from "@/lib/trainers";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Our Aspen Gym & Coaches",
  description:
    "Ajax Fitness was founded in Aspen by David and Danielle Mills. Meet the founders and the coaches.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section page-hero">
        <div className="container split about-grid">
          <div>
            <p className="eyebrow">About Ajax</p>
            <h1>Built by people who live here.</h1>
            <p className="lede">
              Ajax Fitness was founded by David and Danielle Mills, for the
              people who live and play in Aspen.
            </p>
            <p>
              David grew up in Ipswich, England. He studied Sports and
              Exercise Science, then served as a soldier in Afghanistan, where
              he learned what discipline, resilience, and physical fitness are
              really worth.
            </p>
            <p>
              He moved to Aspen more than a decade ago for the mountains and
              the way people live here. What he couldn’t find was a gym built
              for it: one for people training at altitude and spending their
              days outside.
            </p>
            <p>
              So he and Danielle opened Ajax. Good equipment, expert coaching,
              and a place to recover, in a gym small enough to know your name.
            </p>
          </div>
          <figure className="about-photo">
            <Image
              src="/images/founders.webp"
              alt="David and Danielle Mills, founders of Ajax Fitness, on the gym floor."
              width={390}
              height={300}
              sizes="(max-width: 720px) 100vw, 40vw"
            />
            <figcaption className="muted">David and Danielle Mills</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <p className="eyebrow">The team</p>
          <h2>Your coaches.</h2>
          <div className="card-grid card-grid-3">
            {trainers.map((trainer) => (
              <article className="card coach-card" key={trainer.name}>
                <Image
                  src={trainer.photo}
                  alt={`${trainer.name}, ${trainer.role.toLowerCase()} at Ajax Fitness`}
                  width={390}
                  height={300}
                  sizes="(max-width: 720px) 100vw, 33vw"
                />
                <h3>{trainer.name}</h3>
                <p className="muted">{trainer.role}</p>
                <p>{trainer.paragraphs[0]}</p>
              </article>
            ))}
          </div>
          <p>
            <Link href="/personal-training">How coaching works</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <PlaceholderMedia
            src={placeholders.rigSession}
            className="visit-media"
            sizes="(max-width: 720px) 100vw, 50vw"
          />
          <div>
            <p className="eyebrow">Come and see it</p>
            <h2>The best way to know us is to walk in.</h2>
            <p>
              Open every day, {site.hours.access}. Call ahead and someone will
              show you around.
            </p>
            <CallToJoin secondary="contact" />
          </div>
        </div>
      </section>
    </>
  );
}

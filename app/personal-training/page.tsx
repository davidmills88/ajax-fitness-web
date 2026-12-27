import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { CallToJoin } from "@/components/CallToJoin";
import { GlmEmbed } from "@/components/GlmEmbed";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { ReviewsSection } from "@/components/ReviewsSection";
import { placeholders } from "@/lib/placeholders";
import { ptFaq } from "@/lib/ptFaq";
import { personalTrainingJsonLd } from "@/lib/schema";
import { formatFullAddress, site } from "@/lib/site";
import { trainers } from "@/lib/trainers";

export const metadata: Metadata = {
  title: "Personal Trainer in Aspen, CO",
  description: `One-to-one personal training in Aspen with certified coaches Roman Garcia, Erin Young, and Alie James. Strength, ski-season prep, and training for the long run. Call ${site.phoneDisplay}.`,
  alternates: { canonical: "/personal-training" },
  openGraph: {
    title: "Personal Trainer in Aspen, CO | Ajax Fitness",
    description:
      "One-to-one personal training in Aspen with certified coaches. Strength, ski-season prep, and training for the long run.",
    url: "/personal-training",
    images: [placeholders.bandPress],
  },
};

export default function PersonalTrainingPage() {
  return (
    <>
      <JsonLd data={personalTrainingJsonLd()} />

      <section className="hero">
        <PlaceholderMedia
          src={placeholders.bandPress}
          className="hero-media hero-media-face"
          sizes="100vw"
          alt="Member training with a resistance band at Ajax Fitness in Aspen"
          preload
        />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <p className="eyebrow eyebrow-light">Ajax Fitness · Aspen, Colorado</p>
          <h1>Personal training in Aspen.</h1>
          <p className="lede lede-light">
            One-to-one coaching with a certified personal trainer, in a full
            gym in the middle of town. For strength, for ski season, and for
            staying capable for the next twenty years.
          </p>
          <div className="button-row">
            <a className="button button-inverse" href={site.phoneHref}>
              Call {site.phoneDisplay}
            </a>
            <a className="button button-ghost" href="#enquire">
              Ask about training
            </a>
          </div>
          <p className="cta-note cta-note-light">
            {site.reviews.rating}★ · {site.reviews.count} {site.reviews.label}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">What you get</p>
          <h2>What personal training includes.</h2>
          <div className="card-grid feature-grid">
            <article className="card">
              <h3>One-to-one sessions</h3>
              <p>
                Your coach is with you for the whole session, watching every
                rep and adjusting as you go. You always leave knowing what
                comes next.
              </p>
            </article>
            <article className="card">
              <h3>A program written for you</h3>
              <p>
                Travel, altitude, ski season, a quiet May. The plan is written
                around how you live in Aspen, and it changes when your year
                does.
              </p>
            </article>
            <article className="card">
              <h3>Progress you can see</h3>
              <p>
                We start with an InBody scan and a strength check on the OxeFit
                XP1, then repeat them every few months so you can see the
                numbers move.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="trainers" className="section section-tint">
        <div className="container narrow">
          <p className="eyebrow">The trainers</p>
          <h2>Meet our Aspen personal trainers.</h2>
          <p className="lede">
            Three certified coaches. Each one works one-to-one and builds your
            plan around your season.
          </p>
          <ul className="trainer-notes">
            {trainers.map((trainer) => (
              <li key={trainer.name} className="trainer-card">
                <Image
                  src={trainer.photo}
                  alt={`${trainer.name}, ${trainer.role.toLowerCase()} at Ajax Fitness in Aspen`}
                  width={390}
                  height={300}
                  sizes="(max-width: 720px) 100vw, 220px"
                />
                <div>
                  <h3>{trainer.name}</h3>
                  <span className="muted">{trainer.role}</span>
                  {trainer.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <CallToJoin secondary="none" />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <PlaceholderMedia
            src={placeholders.longevity}
            className="visit-media"
            sizes="(max-width: 720px) 100vw, 50vw"
            alt="Coach working one-to-one with a member at Ajax Fitness in Aspen"
          />
          <div>
            <p className="eyebrow">Who it’s for</p>
            <h2>Who trains with a coach here.</h2>
            <ul className="check-list">
              <li>
                <strong>Skiers and riders.</strong> Legs, trunk, and balance
                built before the season, and kept through it.
              </li>
              <li>
                <strong>People starting at fifty, sixty, or seventy.</strong>{" "}
                Strength is what keeps you on the mountain and steady in town.
              </li>
              <li>
                <strong>Anyone coming back.</strong> After an injury or a long
                break, with a licensed athletic trainer on the team.
              </li>
              <li>
                <strong>Visitors.</strong> Keep your training going while you
                are in Aspen. See <Link href="/visiting">visiting Aspen</Link>.
              </li>
            </ul>
            <p className="muted">
              Sessions are in our gym, with the{" "}
              <Link href="/recovery">cold plunge and infrared sauna</Link> a
              few steps from the floor.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>How to start.</h2>
            <p className="muted">
              Every package is built around the person, so we start with a
              conversation. Call us and we’ll walk you through the options and
              what they cost.
            </p>
            <CallToJoin secondary="none" />
          </div>
          <ol className="step-list">
            <li>
              <strong>Talk</strong>
              Tell us how you live, what you want, and what your year looks
              like.
            </li>
            <li>
              <strong>Measure</strong>
              An InBody scan and an OxeFit strength check give us a starting
              point.
            </li>
            <li>
              <strong>Plan</strong>
              Your coach writes the program: strength, mobility, conditioning,
              and recovery.
            </li>
            <li>
              <strong>Train</strong>
              One-to-one sessions with your coach at Ajax Fitness.
            </li>
            <li>
              <strong>Adjust</strong>
              Ski season, travel, a quiet May. The plan changes with you.
            </li>
          </ol>
        </div>
      </section>

      <ReviewsSection
        heading="What clients say about our trainers."
        only={["Hana Bowers", "Julia Clark Russo"]}
      />

      <section className="section section-tint">
        <div className="container narrow">
          <p className="eyebrow">Questions</p>
          <h2>Personal training in Aspen: common questions.</h2>
          <div className="faq-list">
            {ptFaq.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>
                  <h3>{item.question}</h3>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-ink ink-pause ink-close" id="enquire">
        <div className="container split enquire-grid">
          <div>
            <h2>Talk to a trainer.</h2>
            <p>
              Call {site.phoneDisplay}, or send a note and a coach will get
              back to you. We listen first, then suggest what fits.
            </p>
            <CallToJoin inverse secondary="none" />
            <p className="enquire-nap">
              Ajax Fitness
              <br />
              <a href={site.address.mapsUrl}>{formatFullAddress()}</a>
              <br />
              Open every day, {site.hours.access}
            </p>
          </div>
          <div className="enquire-form">
            <h3>Ask about personal training</h3>
            <p>Tell us what you want to work on.</p>
            <GlmEmbed
              kind="form"
              id={site.glm.ptFormId}
              title="Ask Ajax Fitness about personal training"
              light
            />
          </div>
        </div>
      </section>
    </>
  );
}

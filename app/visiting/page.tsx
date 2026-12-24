import type { Metadata } from "next";
import Link from "next/link";
import { GlmEmbed } from "@/components/GlmEmbed";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { placeholders } from "@/lib/placeholders";
import { formatNapShort, site, temporaryPasses } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visiting Aspen",
  description: `A full gym for your time in Aspen. Day pass ${site.plans.day.price}, week ${site.plans.week.price}, two weeks ${site.plans.twoWeek.price}, one month ${site.plans.oneMonth.price}. Open every day, ${site.hours.access}. Buy online or call ${site.phoneDisplay}.`,
};

function BuyButton({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      className={inverse ? "button button-inverse" : "button"}
      href={site.buyUrl}
      target="_blank"
      rel="noopener"
    >
      Buy a pass online
    </a>
  );
}

export default function VisitingPage() {
  return (
    <>
      <section className="hero hero-sparse">
        <PlaceholderMedia
          src={placeholders.mural}
          className="hero-media"
          sizes="100vw"
          preload
        />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <p className="eyebrow eyebrow-light">Visiting Aspen</p>
          <h1>Keep training while you’re here.</h1>
          <p className="lede lede-light">
            A full gym in town, open every day, {site.hours.access}. Passes by
            the day, week, or month.
          </p>
          <div className="button-row">
            <BuyButton inverse />
            <a className="button button-ghost" href={site.phoneHref}>
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <div>
              <p className="eyebrow">Passes</p>
              <h2>Pick the pass that fits your trip.</h2>
            </div>
            <p className="lede">
              Every pass is full gym access for as long as you’re here. No
              joining fee and nothing to cancel.
            </p>
          </div>
          <div className="card-grid pass-grid">
            {temporaryPasses.map((plan) => (
              <article className="card pricing-card" key={plan.id}>
                <h3>{plan.name}</h3>
                <p className="price">{plan.price}</p>
                <p>{plan.detail}</p>
                <a
                  className="button"
                  href={site.buyUrl}
                  target="_blank"
                  rel="noopener"
                >
                  Buy online
                </a>
              </article>
            ))}
          </div>
          <p className="muted">
            Staying longer, or back every season?{" "}
            <Link href="/pricing">See memberships</Link>.
          </p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>What you’ll find.</h2>
          <div className="card-grid card-grid-3">
            <article className="card card-photo">
              <PlaceholderMedia
                src={placeholders.racks}
                className="card-media"
                sizes="(max-width: 960px) 100vw, 33vw"
              />
              <h3>A real gym</h3>
              <p>
                Racks, free weights, machines, and cardio, with room to move.
                Bring your own program and get your work done.
              </p>
            </article>
            <article className="card card-photo">
              <PlaceholderMedia
                src={placeholders.recovery}
                className="card-media"
                sizes="(max-width: 960px) 100vw, 33vw"
              />
              <h3>Cold plunge and sauna</h3>
              <p>
                A private cold plunge and an infrared sauna, a few steps from
                the gym floor. <Link href="/recovery">See recovery</Link>.
              </p>
            </article>
            <article className="card card-photo">
              <PlaceholderMedia
                src={placeholders.coachingFloor}
                className="card-media"
                sizes="(max-width: 960px) 100vw, 33vw"
              />
              <h3>A coach, if you want one</h3>
              <p>
                One-to-one sessions while you’re in town.{" "}
                <Link href="/personal-training">Meet the coaches</Link>.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <p className="eyebrow">Take a look</p>
          <h2>The gym, before you get here.</h2>
          <div className="photo-grid">
            <PlaceholderMedia
              src={placeholders.pricingSpacious}
              className="photo-grid-wide"
              sizes="(max-width: 720px) 100vw, 66vw"
            />
            <PlaceholderMedia
              src={placeholders.dumbbells}
              sizes="(max-width: 720px) 50vw, 33vw"
            />
            <PlaceholderMedia
              src={placeholders.bands}
              sizes="(max-width: 720px) 50vw, 33vw"
            />
            <PlaceholderMedia
              src={placeholders.turfRig}
              sizes="(max-width: 720px) 50vw, 33vw"
            />
            <PlaceholderMedia
              src={placeholders.sauna}
              sizes="(max-width: 720px) 50vw, 33vw"
            />
            <PlaceholderMedia
              src={placeholders.racksLifting}
              sizes="(max-width: 720px) 50vw, 25vw"
            />
            <PlaceholderMedia
              src={placeholders.stretching}
              sizes="(max-width: 720px) 50vw, 25vw"
            />
            <PlaceholderMedia
              src={placeholders.equipmentWall}
              sizes="(max-width: 720px) 50vw, 25vw"
            />
            <PlaceholderMedia
              src={placeholders.monkeyBars}
              sizes="(max-width: 720px) 50vw, 25vw"
            />
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split">
          <PlaceholderMedia
            src={placeholders.visit}
            className="visit-media"
            sizes="(max-width: 720px) 100vw, 50vw"
          />
          <div>
            <p className="eyebrow">Good to know</p>
            <h2>Hours and where to find us.</h2>
            <p>
              Open every day of the year, {site.hours.access}. We’re not a 24/7
              gym.
            </p>
            <p>
              <a href={site.address.mapsUrl}>{formatNapShort()}</a>
            </p>
            <p>
              Questions before you arrive? Call{" "}
              <a href={site.phoneHref}>{site.phoneDisplay}</a>.
            </p>
            <div className="button-row">
              <BuyButton />
            </div>
          </div>
        </div>
      </section>

      <section className="section-ink ink-pause ink-close">
        <div className="container split enquire-grid">
          <div>
            <h2>See you in the gym.</h2>
            <p>
              {site.phoneDisplay}. Open every day, {site.hours.access}.
            </p>
            <div className="button-row">
              <BuyButton inverse />
            </div>
          </div>
          <div className="enquire-form">
            <h3>Have a question first?</h3>
            <p>Send a note and we’ll get back to you.</p>
            <GlmEmbed
              kind="form"
              id={site.glm.websiteFormId}
              title="Ask Ajax Fitness a question"
              light
            />
          </div>
        </div>
      </section>
    </>
  );
}

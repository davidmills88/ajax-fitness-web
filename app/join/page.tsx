import type { Metadata } from "next";
import Link from "next/link";
import { GlmEmbed } from "@/components/GlmEmbed";
import { allPlanIds, site, type PlanId } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/join" },
  title: "Join",
  description: `Join Ajax Fitness in Aspen. Memberships and day, week, or month passes. Call ${site.phoneDisplay} or send us a note.`,
};

const planIds = new Set<PlanId>(allPlanIds);

export default async function JoinPage({ searchParams }: PageProps<"/join">) {
  const { plan } = await searchParams;
  const selected =
    typeof plan === "string" && planIds.has(plan as PlanId)
      ? site.plans[plan as PlanId]
      : undefined;

  return (
    <section className="section page-hero">
      <div className="container split">
        <div className="narrow">
          <p className="eyebrow">Join Ajax Fitness</p>
          <h1>{selected ? selected.name : "Let’s get you started"}</h1>
          <p className="lede">
            {selected
              ? `${selected.price}${selected.cadence}. ${selected.detail} `
              : null}
            You can buy online now, call{" "}
            <a href={site.phoneHref}>{site.phoneDisplay}</a>, or send the form
            and we’ll help you choose.
          </p>
          <p>
            <a
              className="button"
              href={site.buyUrl}
              target="_blank"
              rel="noopener"
            >
              Buy online
            </a>
          </p>
          <GlmEmbed
            kind="form"
            id={site.glm.websiteFormId}
            title="Join Ajax Fitness"
          />
          <p>
            <Link href="/pricing">See all prices</Link> or{" "}
            <Link href="/tour">request a walkthrough</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

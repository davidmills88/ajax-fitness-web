import type { Metadata } from "next";
import { GlmEmbed } from "@/components/GlmEmbed";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancel a membership",
  description: `Request to cancel an Ajax Fitness membership, or call ${site.phoneDisplay}.`,
  robots: { index: false },
};

export default function CancellationPage() {
  return (
    <section className="section page-hero">
      <div className="container narrow">
        <p className="eyebrow">Members</p>
        <h1>Cancel a membership</h1>
        <p className="lede">
          Send the form below, or call{" "}
          <a href={site.phoneHref}>{site.phoneDisplay}</a>.
        </p>
        <GlmEmbed
          kind="form"
          id={site.glm.cancellationFormId}
          title="Cancel an Ajax Fitness membership"
          height={1100}
        />
      </div>
    </section>
  );
}

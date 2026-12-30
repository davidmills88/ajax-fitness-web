import type { Metadata } from "next";
import { privacyPolicy } from "@/lib/privacy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy policy",
  description: "How Ajax Fitness collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section page-hero">
      <div className="container narrow legal">
        <p className="eyebrow">Ajax Fitness</p>
        <h1>Privacy policy</h1>
        {privacyPolicy(site.email).map((block, index) => (
          <div key={block.heading ?? index}>
            {block.heading ? <h2>{block.heading}</h2> : null}
            {block.paragraphs?.map((text) => <p key={text}>{text}</p>)}
            {block.list ? (
              <ul>
                {block.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

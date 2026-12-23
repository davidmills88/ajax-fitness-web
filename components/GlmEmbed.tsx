import { site } from "@/lib/site";

type GlmEmbedProps = {
  kind: "form" | "booking";
  id: string;
  title: string;
  height?: number;
};

export function GlmEmbed({ kind, id, title, height = 600 }: GlmEmbedProps) {
  const src = `${site.glm.widgetBase}/${kind}/${id}`;

  return (
    <div className="glm-embed">
      <iframe src={src} title={title} style={{ height }} />
      <p className="muted">
        Form not loading? <a href={src}>Open it here</a> or call{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>.
      </p>
    </div>
  );
}

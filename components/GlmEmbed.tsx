import { site } from "@/lib/site";

type GlmEmbedProps = {
  kind: "form" | "booking";
  id: string;
  title: string;
  height?: number;
  light?: boolean;
};

export function GlmEmbed({ kind, id, title, height = 600, light = false }: GlmEmbedProps) {
  const src = `${site.glm.widgetBase}/${kind}/${id}`;

  return (
    <div className={light ? "glm-embed glm-embed-light" : "glm-embed"}>
      <iframe src={src} title={title} style={{ height }} />
      <p className="muted">
        Form not loading? <a href={src}>Open it here</a> or call{" "}
        <a href={site.phoneHref}>{site.phoneDisplay}</a>.
      </p>
    </div>
  );
}

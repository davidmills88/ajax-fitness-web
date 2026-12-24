import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { placeholders } from "@/lib/placeholders";

const defaultPhotos = [
  placeholders.hero,
  placeholders.dumbbells,
  placeholders.hours,
  placeholders.equipmentWall,
  placeholders.sauna,
  placeholders.racksLifting,
  placeholders.turfRig,
  placeholders.deadlift,
  placeholders.bands,
];

type GymGalleryProps = {
  /** First photo is shown large. */
  photos?: string[];
};

export function GymGallery({ photos = defaultPhotos }: GymGalleryProps) {
  return (
    <section className="section gallery-section">
      <div className="container">
        <p className="eyebrow">Take a look</p>
        <h2>The gym, before you get here.</h2>
        <div className="photo-grid">
          {photos.map((src, i) => (
            <PlaceholderMedia
              key={src}
              src={src}
              className={i === 0 ? "photo-grid-wide" : undefined}
              sizes={
                i === 0
                  ? "(max-width: 720px) 100vw, 50vw"
                  : "(max-width: 720px) 50vw, 25vw"
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

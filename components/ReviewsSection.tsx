import { site } from "@/lib/site";

export function ReviewsSection({
  heading = "What members say.",
  only,
}: {
  heading?: string;
  /** Show only the reviews from these reviewers. */
  only?: string[];
} = {}) {
  const { reviews } = site;
  const quotes = only
    ? reviews.quotes.filter((review) => only.includes(review.name))
    : reviews.quotes;

  return (
    <section className="section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="reviews-intro">
          <p className="eyebrow">{reviews.label}</p>
          <h2 id="reviews-heading">{heading}</h2>
          <p
            className="reviews-aggregate"
            aria-label={`${reviews.rating} out of 5 from ${reviews.count} ${reviews.label}`}
          >
            <span className="reviews-score">{reviews.rating}</span>
            <span className="reviews-stars" aria-hidden="true">
              ★★★★★
            </span>
            <span>
              {reviews.count} {reviews.label}
            </span>
          </p>
        </div>
        <div className="card-grid reviews-grid">
          {quotes.map((review) => (
            <figure key={review.name} className="card review-card">
              <blockquote>
                <p>“{review.text}”</p>
              </blockquote>
              <figcaption>{review.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

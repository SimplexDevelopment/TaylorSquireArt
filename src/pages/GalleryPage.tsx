import { useMemo, useState } from "react";
import { artworks } from "../data/artworks";

type MediumFilter = "All" | "Oil" | "Acrylic" | "Mixed Media";

export function GalleryPage() {
  const [filter, setFilter] = useState<MediumFilter>("All");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const byMedium =
      filter === "All"
        ? artworks
        : artworks.filter((item) => item.medium === filter);

    return [...byMedium].sort((a, b) => b.year - a.year);
  }, [filter]);

  const lightboxItem = filtered.find((item) => item.id === lightboxId) ?? null;

  return (
    <section className="gallery-section">
      <div className="section-header gallery-header">
        <div>
          <p className="eyebrow">Gallery</p>
          <h1>Original artwork collection</h1>
        </div>
        <label className="filter-control">
          Filter by medium
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as MediumFilter)}
          >
            <option value="All">All</option>
            <option value="Oil">Oil</option>
            <option value="Acrylic">Acrylic</option>
            <option value="Mixed Media">Mixed Media</option>
          </select>
        </label>
      </div>

      <div className="card-grid">
        {filtered.map((piece) => (
          <article className="art-card" key={piece.id}>
            <button
              className="image-button"
              type="button"
              onClick={() => setLightboxId(piece.id)}
              aria-label={`Open ${piece.title}`}
            >
              <img src={piece.image} alt={piece.title} loading="lazy" />
            </button>
            <div className="art-card-body">
              <div className="art-card-title-row">
                <h2>{piece.title}</h2>
                <span>{piece.year}</span>
              </div>
              <p>{piece.description}</p>
              <p>
                {piece.medium} · {piece.dimensions}
              </p>
              <div className="art-meta">
                <span>${piece.price.toLocaleString()}</span>
                <span
                  className={
                    piece.availability === "Available"
                      ? "status status-available"
                      : "status"
                  }
                >
                  {piece.availability}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {lightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title} preview`}
          onClick={() => setLightboxId(null)}
        >
          <div className="lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button
              className="lightbox-close"
              type="button"
              onClick={() => setLightboxId(null)}
            >
              Close
            </button>
            <img src={lightboxItem.image} alt={lightboxItem.title} />
            <h2>{lightboxItem.title}</h2>
            <p>{lightboxItem.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}

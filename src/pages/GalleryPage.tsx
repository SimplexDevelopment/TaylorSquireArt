import { useEffect, useMemo, useRef, useState } from "react";
import { artworks } from "../data/artworks";
import { site } from "../data/site";

type MediumFilter = "All" | "Oil" | "Acrylic" | "Mixed Media";

export function GalleryPage() {
  const [filter, setFilter] = useState<MediumFilter>("All");
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [isLightboxClosing, setIsLightboxClosing] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  const filtered = useMemo(() => {
    const byMedium =
      filter === "All"
        ? artworks
        : artworks.filter((item) => item.medium === filter);

    return [...byMedium].sort((a, b) => b.year - a.year);
  }, [filter]);

  const lightboxItem = filtered.find((item) => item.id === lightboxId) ?? null;

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const openLightbox = (id: string) => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsLightboxClosing(false);
    setLightboxId(id);
  };

  const closeLightbox = () => {
    if (!lightboxId || isLightboxClosing) return;
    setIsLightboxClosing(true);
    closeTimeoutRef.current = window.setTimeout(() => {
      setLightboxId(null);
      setIsLightboxClosing(false);
      closeTimeoutRef.current = null;
    }, 220);
  };

  return (
    <section className="gallery-section">
      <div className="section-header gallery-header">
        <div>
          <p className="eyebrow">{site.gallery.eyebrow}</p>
          <h1>{site.gallery.heading}</h1>
        </div>
        <label className="filter-control">
          {site.gallery.filterLabel}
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
              className="art-card-button"
              type="button"
              onClick={() => openLightbox(piece.id)}
              aria-label={`Open ${piece.title}`}
            >
              <img src={piece.image} alt={piece.title} loading="lazy" />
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
            </button>
          </article>
        ))}
      </div>

      {lightboxItem && (
        <div
          className={`lightbox${isLightboxClosing ? " is-closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.title} preview`}
          onClick={closeLightbox}
        >
          <div className="lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-header">
              <button
                className="lightbox-close"
                type="button"
                aria-label="Close preview"
                onClick={closeLightbox}
              />
            </div>
            <img src={lightboxItem.image} alt={lightboxItem.title} />
            <h2>{lightboxItem.title}</h2>
            <p>{lightboxItem.description}</p>
          </div>
        </div>
      )}
    </section>
  );
}

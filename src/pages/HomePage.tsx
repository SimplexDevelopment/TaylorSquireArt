import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { artworks } from "../data/artworks";
import { site } from "../data/site";

const featuredWorks = artworks.filter((item) => item.featured).slice(0, 3);

export function HomePage() {
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [isLightboxClosing, setIsLightboxClosing] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);

  const lightboxItem = featuredWorks.find((item) => item.id === lightboxId) ?? null;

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
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1>{site.hero.headline}</h1>
          <p className="hero-copy">{site.hero.copy}</p>
          <div className="hero-actions">
            <Link className="btn btn-cta" to="/gallery">
              {site.hero.primaryCtaLabel}
            </Link>
            <a className="btn btn-ghost" href="#contact">
              {site.hero.secondaryCtaLabel}
            </a>
          </div>
        </div>
        <aside className="portrait-placeholder" aria-label="Artist portrait placeholder">
          <div className="portrait-placeholder-inner">
            <span className="portrait-badge">Portrait Placeholder</span>
            <p>Artist portrait image goes here.</p>
          </div>
        </aside>
      </section>

      <section className="statement-section">
        <div>
          <h2>{site.about.heading}</h2>
          <p>{site.about.body}</p>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2>{site.featured.heading}</h2>
          <Link className="text-link" to="/gallery">
            {site.featured.linkLabel}
          </Link>
        </div>
        <div className="card-grid">
          {featuredWorks.map((piece) => (
            <article className="art-card" key={piece.id}>
              <button
                className="art-card-button"
                type="button"
                onClick={() => openLightbox(piece.id)}
                aria-label={`Open ${piece.title}`}
              >
                <img src={piece.image} alt={piece.title} loading="lazy" />
                <div className="art-card-body">
                  <h3>{piece.title}</h3>
                  <p>{piece.medium}</p>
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
      </section>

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
            <p>
              {lightboxItem.medium} · {lightboxItem.dimensions} · {lightboxItem.year}
            </p>
            <div className="art-meta">
              <span>${lightboxItem.price.toLocaleString()}</span>
              <span
                className={
                  lightboxItem.availability === "Available"
                    ? "status status-available"
                    : "status"
                }
              >
                {lightboxItem.availability}
              </span>
            </div>
          </div>
        </div>
      )}

      <section className="contact-section" id="contact">
        <div>
          <h2>{site.contact.heading}</h2>
          <p>{site.contact.body}</p>
        </div>
        <form
          className="contact-form"
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Do not fill this out: <input name="bot-field" />
            </label>
          </p>
          <label>
            Name
            <input name="name" type="text" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Inquiry Type
            <select name="inquiryType" defaultValue="Artwork Inquiry">
              <option>Artwork Inquiry</option>
              <option>Commission Request</option>
              <option>General Question</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required />
          </label>
          <button className="btn btn-primary" type="submit">
            Send Message
          </button>
        </form>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { artworks } from "../data/artworks";

const featuredWorks = artworks.filter((item) => item.featured).slice(0, 3);

export function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">Taylor Squire Art</p>
          <h1>Dark romantic paintings with gothic and victorian influence.</h1>
          <p className="hero-copy">
            Original pieces designed for collectors who want atmosphere, story, and
            old-world drama in contemporary spaces.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-cta" to="/gallery">
              Enter Gallery
            </Link>
            <a className="btn btn-ghost" href="#contact">
              Ask About a Piece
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
          <h2>Artist Statement</h2>
          <p>
            Taylor Squire is an artist from Baldwin Park, Florida. Her work consists of victorian and gothic influenced dark romantic paintings, often featuring themes of pop culture and symbolism. Taylor's art is designed for collectors who want atmosphere, story, and old-world drama in contemporary spaces. Her pieces are created using oil, acrylic, and mixed media on canvas. Taylor's work has been featured in several exhibitions and is held in private collections across the United States.
          </p>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Works</h2>
          <Link className="text-link" to="/gallery">
            View full collection
          </Link>
        </div>
        <div className="card-grid">
          {featuredWorks.map((piece) => (
            <article className="art-card" key={piece.id}>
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
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <h2>Contact</h2>
          <p>
            Interested in an available piece, commission availability, or studio
            updates? Send a message and Taylor will reply directly.
          </p>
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

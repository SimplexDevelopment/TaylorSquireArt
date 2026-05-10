export type Artwork = {
  id: string;
  title: string;
  image: string;
  price: number;
  dimensions: string;
  medium: "Oil" | "Acrylic" | "Mixed Media";
  year: number;
  availability: "Available" | "Sold";
  description: string;
  featured: boolean;
  /** Lower numbers appear first in Featured Works on the Home page. */
  order?: number;
};

// Eagerly load every artwork JSON file at build time.
// Decap CMS writes new files into this folder; Vite picks them up on rebuild.
const modules = import.meta.glob<{ default: Artwork }>(
  "../content/artworks/*.json",
  { eager: true }
);

export const artworks: Artwork[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => {
    const ao = a.order ?? 100;
    const bo = b.order ?? 100;
    if (ao !== bo) return ao - bo;
    return a.title.localeCompare(b.title);
  });

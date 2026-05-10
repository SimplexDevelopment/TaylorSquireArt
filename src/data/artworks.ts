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
};

export const artworks: Artwork[] = [
  {
    id: "veil-of-thorns",
    title: "Veil of Thorns",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80",
    price: 1450,
    dimensions: "24 x 36 in",
    medium: "Oil",
    year: 2026,
    availability: "Available",
    description: "A haunted rose cathedral swallowed in moonlit fog.",
    featured: true,
  },
  {
    id: "mourning-hall",
    title: "Mourning Hall",
    image:
      "https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=1200&q=80",
    price: 1120,
    dimensions: "18 x 24 in",
    medium: "Mixed Media",
    year: 2025,
    availability: "Available",
    description: "Victorian architecture dissolving into grief-laced gold leaf.",
    featured: true,
  },
  {
    id: "blackwater-saint",
    title: "Blackwater Saint",
    image:
      "https://images.unsplash.com/photo-1504093376055-b3094b674dcb?auto=format&fit=crop&w=1200&q=80",
    price: 1690,
    dimensions: "30 x 40 in",
    medium: "Acrylic",
    year: 2024,
    availability: "Sold",
    description: "A solitary icon standing over a drowned chapel of glass.",
    featured: false,
  },
  {
    id: "cathedral-embers",
    title: "Cathedral Embers",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    price: 980,
    dimensions: "16 x 20 in",
    medium: "Acrylic",
    year: 2023,
    availability: "Available",
    description: "Burnt reds and iron blacks in a candlelit ritual interior.",
    featured: false,
  },
  {
    id: "widows-lantern",
    title: "Widow's Lantern",
    image:
      "https://images.unsplash.com/photo-1508182314998-3bd49473002f?auto=format&fit=crop&w=1200&q=80",
    price: 1325,
    dimensions: "20 x 30 in",
    medium: "Oil",
    year: 2022,
    availability: "Available",
    description: "A night procession in blue-black haze and candle smoke.",
    featured: true,
  },
];

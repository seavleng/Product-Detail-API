// src/lib/product.ts
export type productType = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: {
    id: number;
    name: string;
    image: string;
  };
  images: string[];
};
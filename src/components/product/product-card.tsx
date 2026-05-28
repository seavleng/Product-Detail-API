"use client";
import Link from "next/link";

type productType = {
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

export default function ProductCardComponent({
  id,
  title,
  description,
  price,
  images,
  category,
}: productType) {
  return (
    <Link href={`/product/${id}`}>
      <div className="border rounded-lg p-3 hover:shadow-md transition cursor-pointer">
        <img
          src={images?.[0]}
          alt={title}
          className="w-full h-40 object-cover rounded"
          onError={(e) =>
            (e.currentTarget.src = "https://placehold.co/300x200")
          }
        />
        <p className="text-xs text-gray-400 mt-1">{category?.name}</p>
        <h2 className="font-bold text-sm mt-1 line-clamp-1">{title}</h2>
        <p className="text-gray-500 text-xs line-clamp-2 mt-1">{description}</p>
        <p className="text-green-600 font-bold mt-2">${price}</p>
      </div>
    </Link>
  );
}
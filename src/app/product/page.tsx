import Link from "next/link";

export default async function ProductPage() {
  const response = await fetch("https://api.escuelajs.co/api/v1/products");
  const products = await response.json();


  console.log("first product id:", products[0]?.id);

  return (
    <div className="grid grid-cols-5 gap-5 p-5">
      {products.map((product: any) => (
        <Link href={`/product/${product.id}`} key={product.id}>
          <div className="border p-3 rounded hover:shadow-md transition cursor-pointer">
            <img
              src={product.images?.[0]}
              alt={product.title}
              className="w-full h-40 object-cover rounded"
            />
            <p className="text-xs text-gray-400 mt-1">{product.category?.name}</p>
            <h2 className="font-bold text-sm mt-1 line-clamp-1">{product.title}</h2>
            <p className="text-green-600 font-bold mt-2">${product.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
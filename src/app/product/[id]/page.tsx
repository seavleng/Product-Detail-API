type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const response = await fetch(
    `https://api.escuelajs.co/api/v1/products/${id}`
  );
  const product = await response.json();

  if (!product.title) {
    return (
      <div className="p-10">
        <a href="/product" className="text-blue-500">← Back</a>
        <p className="mt-5 text-red-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <a href="/product" className="text-blue-500 text-sm">
        ← Back
      </a>
      <div className="mt-5 border rounded-lg p-5 shadow">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="w-full h-72 object-cover rounded"
        />
        <p className="text-xs text-gray-400 mt-3">{product.category?.name}</p>
        <h1 className="text-2xl font-bold mt-1">{product.title}</h1>
        <p className="text-green-600 text-xl font-bold mt-2">${product.price}</p>
        <p className="text-gray-600 mt-3">{product.description}</p>
        <div className="grid grid-cols-3 gap-3 mt-5">
          {product.images?.map((img: string, index: number) => (
            <img
              key={index}
              src={img}
              className="w-full h-32 object-cover rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // In real app, you'd fetch product data based on params.id

  const resolvedParams = await params;

  const productInfo = {
    "1": {
      name: "Laptop",
      price: "₹45,000",
      description: "High-performance laptop",
    },
    "2": { name: "Phone", price: "₹25,000", description: "Latest smartphone" },
    "3": { name: "Tablet", price: "₹15,000", description: "Portable tablet" },
    "4": {
      name: "Headphones",
      price: "₹5,000",
      description: "Wireless headphones",
    },
  };

  console.log("id", resolvedParams);

  const product = productInfo[
    resolvedParams.id as keyof typeof productInfo
  ] || {
    name: "Product Not Found",
    price: "N/A",
    description: "This product does not exist",
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
        <p className="text-2xl text-green-600 font-semibold mb-4">
          {product.price}
        </p>
        <p className="text-gray-700 mb-6">{product.description}</p>
        <div className="bg-blue-50 p-4 rounded">
          <p className="text-sm text-gray-600">
            Product ID: {resolvedParams.id}
          </p>
        </div>
      </div>
    </main>
  );
}

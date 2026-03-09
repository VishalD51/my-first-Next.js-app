import Link from "next/link";

export default function Products() {
  const products = [
    { id: 1, name: "Laptop", price: "₹45,000" },
    { id: 2, name: "Phone", price: "₹25,000" },
    { id: 3, name: "Tablet", price: "₹15,000" },
    { id: 4, name: "Headphones", price: "₹5,000" },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Our Products</h1>
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="border p-6 rounded hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600">{product.price}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

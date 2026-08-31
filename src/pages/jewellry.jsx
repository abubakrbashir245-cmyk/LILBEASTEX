import Navbar from "../conponent/navbar";

const products = [
  { image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=500", name: "Gold Necklaces", price: "From $18.00" },
  { image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=500", name: "Hoop Earrings", price: "From $6.50" },
  { image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500", name: "Rings Set", price: "From $9.99" },
  { image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=500", name: "Bracelets", price: "From $12.00" },
];

export default function Jewellry() {
  return (
    <>
      <Navbar />
      <main className="px-4 md:px-12 py-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-light text-gray-800">Wholesale Jewellry</h1>
          <p className="mt-1 text-gray-500">Add finishing touches to every collection</p>
          <ProductGrid products={products} />
        </div>
      </main>
    </>
  );
}

function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
      {products.map((product) => (
        <article key={product.name} className="bg-white rounded shadow-sm overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-72 object-cover" />
          <div className="p-3">
            <h2 className="text-sm font-medium text-gray-800">{product.name}</h2>
            <p className="text-sm text-gray-500">{product.price}</p>
            <button className="mt-2 w-full border border-[#6a8aab] text-[#6a8aab] text-xs py-2 rounded hover:bg-[#6a8aab] hover:text-white transition">Shop Now</button>
          </div>
        </article>
      ))}
    </div>
  );
}

import Navbar from "../conponent/navbar";

const products = [
  { image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500", name: "Summer Dresses", price: "From $12.50" },
  { image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=500", name: "Casual Tops", price: "From $8.99" },
  { image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=500", name: "Wide Leg Pants", price: "From $15.00" },
  { image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=500", name: "Blazers", price: "From $22.00" },
];

function WomanApparel() {
  return (
    <>
      <Navbar />
      <main className="px-4 md:px-12 py-12 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-light text-gray-800">Wholesale Women's Apparel</h1>
          <p className="mt-1 text-gray-500">Shop the latest styles for your store</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {products.map((product) => (
              <article key={product.name} className="bg-white rounded shadow-sm overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-72 object-cover" />
                <div className="p-3">
                  <h2 className="text-sm font-medium text-gray-800">{product.name}</h2>
                  <p className="text-sm text-gray-500">{product.price}</p>
                  <button className="mt-2 w-full border border-[#6a8aab] text-[#6a8aab] text-xs py-2 rounded hover:bg-[#6a8aab] hover:text-white transition">
                    Shop Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default  WomanApparel

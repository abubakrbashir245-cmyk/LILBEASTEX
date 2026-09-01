import { useState, useEffect } from "react";

const images = [
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200",
  "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200"
];

const menuItems = [
  { name: "Women's Apparel" },
  { name: "Jewelry" },
  { name: "Accessories" },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [showCookies, setShowCookies] = useState(true);
  const [activeTab, setActiveTab] = useState("Women Apparel");

  // Auto change hero images every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans">
      
      {/* 1. NAVBAR + TOP BAR */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        {/* Top Free Shipping Bar */}
        <div className="bg-gray-100 text-center text-xs py-2 text-gray-700">
          FG FREE SHIPPING for Everyone– On Orders over $300 | <span className="underline cursor-pointer">Detail</span>
        </div>

        {/* Logo + Search + Cart */}
        <div className="flex items-center justify-between px-4 md:px-12 py-3">
          <h1 className="text-xl md:text-2xl font-bold tracking-widest text-[#6a8aab]">
            FASHIONGO <span className="text-gray-400 font-normal text-xs md:text-sm">WHOLESALE</span>
          </h1>

          <div className="hidden md:flex items-center border border-gray-300 rounded px-3 py-1 w-64">
            <span>🔍</span>
            <input placeholder="Plus Size Sets" className="outline-none ml-2 w-full text-sm" />
          </div>

          <div className="text-2xl cursor-pointer">🛍️</div>
        </div>

        {/* Menu Links */}
        <div className="hidden lg:flex justify-center gap-8 border-t py-2 text-sm">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(
                item.name === "Women's Apparel" ? "Women Apparel" : item.name
              )}
              className="hover:text-[#6a8aab]"
            >
              {item.name}
            </button>
          ))}
          <button className="text-blue-600 font-semibold">EDIT</button>
        </div>
      </nav>

      {/* 2. HERO SECTION WITH CHANGING PICS */}
      <section 
        className="relative h-[70vh] bg-cover bg-center flex items-center px-6 md:px-20 transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url("${images[current]}")`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative z-10 text-white max-w-2xl">
          <h2 className="text-3xl md:text-5xl leading-tight">
            <span className="italic font-light">Wholesale</span> marketplace <br/>
            <span className="font-extrabold tracking-wide">YOU CAN RELY ON</span>
          </h2>
          <p className="mt-4 text-lg">
            Guiding success for every retail buyer in every stage
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
            <button className="border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition">
              Sign Up To Shop
            </button>
            <p className="text-sm">
              Already have an account? <span className="underline cursor-pointer font-semibold">Sign In</span>
            </p>
          </div>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 rounded-full ${i === current ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SECTION - WOMEN APPAREL / JEWELRY / ACCESSORIES */}
      <section className="px-4 md:px-12 py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <TabsSection activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </section>

      {/* 3. COOKIE BANNER */}
      {showCookies && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 shadow-lg z-50">
          <p className="max-w-3xl mb-2 md:mb-0">
            By clicking "Accept All Cookies", you agree to the storing of cookies on your device...
          </p>
          <div className="flex gap-3">
            <button className="underline">Cookies Settings</button>
            <button 
              onClick={() => setShowCookies(false)}
              className="bg-black text-white px-5 py-2 rounded"
            >
              Accept All Cookies
            </button>
          </div>
        </div>
      )}
    </div>

       
  );
}

function TabsSection({ activeTab, setActiveTab }) {
  const products = {
    "Women Apparel": [
      ["Summer Dresses", "From $12.50", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=500"],
      ["Casual Tops", "From $8.99", "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=500"],
      ["Wide Leg Pants", "From $15.00", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=500"],
      ["Blazers", "From $22.00", "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=500"],
    ],
    Jewelry: [
      ["Gold Necklaces", "From $18.00", "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=500"],
      ["Hoop Earrings", "From $6.50", "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=500"],
      ["Rings Set", "From $9.99", "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=500"],
      ["Bracelets", "From $12.00", "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=500"],
    ],
    Accessories: [
      ["Tote Bags", "From $14.00", "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=500"],
      ["Hats & Caps", "From $7.50", "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=500"],
      ["Scarves", "From $5.99", "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=500"],
      ["Sunglasses", "From $10.00", "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=500"],
    ],
  };

  return (
    <div>
      <div className="flex justify-center gap-8 border-b mb-10">
        {Object.keys(products).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-lg font-medium ${activeTab === tab ? "border-b-2 border-[#6a8aab] text-[#6a8aab]" : "text-gray-500 hover:text-black"}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products[activeTab].map(([name, price, image]) => (
          <article key={name} className="bg-white rounded shadow-sm overflow-hidden">
            <img src={image} alt={name} className="w-full h-72 object-cover" />
            <div className="p-3">
              <h3 className="text-sm font-medium text-gray-800">{name}</h3>
              <p className="text-sm text-gray-500">{price}</p>
              <button className="mt-2 w-full border border-[#6a8aab] text-[#6a8aab] text-xs py-2 rounded hover:bg-[#6a8aab] hover:text-white transition">Shop Now</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

    
import { useState } from "react";
import { Link } from "react-router-dom";

const menuItems = [
  { name: "Women's Apparel", dropdown: null },
  { name: "Jewelry", dropdown: null },
  { name: "Accessories", dropdown: null },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Free Shipping Bar */}
      <div className="bg-gray-100 text-center text-xs py-2 text-gray-700">
        FG FREE SHIPPING for Everyone– On Orders over $300 | <span className="underline cursor-pointer">Detail</span>
      </div>

      <div>
        <Link to="/">Home</Link>
        <Link to="/apparel">Woman apparel</Link>
        <Link to="/access">Accessories</Link>
        <Link to="/jewellry">Jewellry</Link>
      </div>

      {/* Main Nav */}
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        {/* Logo */}
        <Link to="/" className="no-underline">
          <h1 className="text-xl md:text-2xl font-bold tracking-widest text-[#6a8aab]">
            FASHIONGO <span className="text-gray-400 font-normal text-xs md:text-sm">WHOLESALE</span>
          </h1>
        </Link>

        {/* Search */}
        <div className="hidden md:flex items-center border border-gray-300 rounded px-3 py-1 w-64">
          <span>🔍</span>
          <input placeholder="Plus Size Sets" className="outline-none ml-2 w-full text-sm" />
        </div>

        {/* Cart Icon */}
        <div className="text-2xl cursor-pointer">🛍️</div>
      </div>

      {/* Menu Links */}
      <div className="hidden lg:flex justify-center gap-8 border-t py-2 text-sm">
        {menuItems.map((item) => (
          <div 
            key={item.name}
            className="relative"
            onMouseEnter={() => item.name !== "Women's Apparel" && setOpenMenu(item.name)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            {item.name === "Women's Apparel" ? (
              <Link to="/womens-apparel" className="hover:text-[#6a8aab] flex items-center gap-1 no-underline text-black">
                {item.name}
                {item.dropdown && <span className="text-xs">▼</span>}
              </Link>
            ) : (
              <button className="hover:text-[#6a8aab] flex items-center gap-1">
                {item.name}
                {item.dropdown && <span className="text-xs">▼</span>}
              </button>
            )}

            {/* Dropdown - only for non-Women's Apparel items */}
            {item.name !== "Women's Apparel" && item.dropdown && openMenu === item.name && (
              <div className="absolute top-8 left-0 bg-white shadow-lg rounded w-48 p-3 z-50">
                {item.dropdown.map((sub) => (
                  <p key={sub} className="py-1 hover:text-[#6a8aab] cursor-pointer">{sub}</p>
                ))}
              </div>
            )}
          </div>
        ))}
        <button className="text-blue-600 font-semibold">EDIT</button>
      </div>
    </nav>
  );
}
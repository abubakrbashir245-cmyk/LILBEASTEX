
import Navbar from "../conponent/navbar";

export default function Home() {
  return (
    <section className="relative bg-white overflow-hidden">
             <Navbar />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center min-h-[600px]">
        
        <div className="px-6 md:px-10 py-16 relative z-10">
          <p className="text-sm font-semibold tracking-widest text-[#55c48b] uppercase mb-4">
            We are expert team
          </p>
 
          <h1 className="text-4xl md:text-5xl font-bold text-[#0c0c0c] leading-tight mb-6">
            We create products
            <br />
            that makes people’s{" "}
            <span className="underline decoration-[#04869e] text-[#04869e]">
              lives
            </span>
            <br />
            easier &amp; better.
          </h1>
 
          <div className="flex items-center gap-6">
            <a
              href="/services"
              className="inline-block bg-white border border-[#03869e] text-[#03869e] font-medium px-7 py-3 rounded-full shadow-sm hover:bg-[#03869e] hover:text-white transition-colors"
            >
              How it works?
            </a>
 
            <a
              href="/about"
              className="text-sm text-gray-400 underline hover:text-gray-600 transition-colors"
            >
              Read the full story line
            </a>
          </div>
        </div>
 
        
        <div className="relative h-full min-h-[500px]">
          <img
            src="https://xtratheme.com/elementor/business-4/wp-content/uploads/sites/37/2020/12/slider-layer-1.webp"
            alt="Our team collaborating"
            className="absolute inset-0 w-full h-full object-contain object-left md:scale-125 md:origin-left"
          />
        </div>
      </div>
    </section>
  )
}
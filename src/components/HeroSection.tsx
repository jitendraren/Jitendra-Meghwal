import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, ArrowRight, Shield, Award, Sparkles, Download } from "lucide-react";

interface HeroSectionProps {
  onNavigate: (page: string) => void;
  phone: string;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", // Luxury sliding villa
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80", // High-end casement estate
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"  // Sunny luxury terrace
];

const SLOGANS = [
  {
    title: "Luxury uPVC & Windows",
    subtitle: "Experience architectural excellence with our German-engineered uPVC systems. Designed for durability, thermal efficiency, and silent living.",
    tag: "Authorized Partner: JAMEX PEARL"
  },
  {
    title: "20 Years & Warranty",
    subtitle: "Our profiles are warranted to endure extreme heat, high UV rays, and strong winds without ever cracking or fading.",
    tag: "Premium Certified Partner"
  },
  {
    title: "Breathtaking & Quiet Views",
    subtitle: "Built to block duststorms, prevent water seepage, and suppress outside noise by up to 40dB for serene, silent living.",
    tag: "Sujla UPVC Quality Standard"
  }
];

export default function HeroSection({ onNavigate, phone }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const titleParts = SLOGANS[currentSlide].title.split(" & ");

  return (
    <div id="hero-section" className="relative min-h-[calc(100vh-80px)] w-full overflow-hidden bg-white text-slate-900 font-sans flex flex-col md:grid md:grid-cols-12 border-b border-slate-100">
      {/* Decorative vertical banner */}
      <div className="absolute bottom-32 left-0 w-8 h-32 bg-brand-blue hidden lg:flex flex-col items-center justify-center gap-4 text-white text-[9px] font-black uppercase tracking-widest z-20">
        <span className="-rotate-90 whitespace-nowrap">FOLLOW THE QUALITY</span>
      </div>

      {/* Left Column: Bold Typography & Slogans */}
      <section className="col-span-12 md:col-span-7 p-6 sm:p-12 md:p-16 lg:p-24 flex flex-col justify-center relative min-h-[500px] md:min-h-0 bg-white">
        <div className="mb-6">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentSlide}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="inline-block px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-bold uppercase tracking-widest border border-blue-100"
            >
              {SLOGANS[currentSlide].tag}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="h-[200px] sm:h-[260px] md:h-[280px] lg:h-[320px] flex flex-col justify-center mb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-[75px] xl:text-[90px] font-black leading-[0.85] tracking-tighter text-slate-900 mb-6 uppercase">
                {titleParts[0]}
                <br />
                <span className="text-brand-blue">{titleParts[1]}</span>
              </h1>

              <p className="max-w-md text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
                {SLOGANS[currentSlide].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic CTA Buttons Group */}
        <div className="flex flex-wrap gap-4 mb-10">
          <button
            id="hero-get-quote-btn"
            onClick={() => onNavigate("products")}
            className="px-6 py-3 bg-brand-blue text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-blue/90 transition-all rounded-none active:scale-95 cursor-pointer flex items-center gap-2 shadow-md"
          >
            Get Quote
            <ArrowRight className="h-4 w-4" />
          </button>

          <a
            id="hero-call-now-btn"
            href={`tel:${phone}`}
            className="px-6 py-3 border-2 border-brand-blue text-brand-blue text-xs font-bold uppercase tracking-widest hover:bg-brand-blue hover:text-white transition-all rounded-none flex items-center gap-2"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>

          <button
            id="hero-catalogue-btn"
            onClick={() => onNavigate("catalogue")}
            className="px-6 py-3 bg-brand-green text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-green-200 rounded-none hover:bg-brand-green/95 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Catalogue
          </button>
        </div>

        {/* Warranty, shades, and thermal tech counters */}
        <div className="flex gap-6 border-t border-slate-100 pt-8">
          <div className="flex flex-col">
            <span className="text-3xl lg:text-4xl font-black text-slate-900">20</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00B140] mt-1">Years Warranty</span>
          </div>
          <div className="w-px h-12 bg-slate-200" />
          <div className="flex flex-col">
            <span className="text-3xl lg:text-4xl font-black text-slate-900">40+</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00B140] mt-1">Premium Shades</span>
          </div>
          <div className="w-px h-12 bg-slate-200" />
          <div className="flex flex-col">
            <span className="text-3xl lg:text-4xl font-black text-slate-900">0.2</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00B140] mt-1">U-Value Tech</span>
          </div>
        </div>
      </section>

      {/* Right Column: Sliding Showcase Image inside white border container */}
      <section className="col-span-12 md:col-span-5 bg-slate-50 relative flex items-center justify-center p-6 sm:p-12 overflow-hidden border-t md:border-t-0 md:border-l border-slate-100">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-white opacity-50" />
        
        {/* Mockup Frame with thick white border */}
        <div className="relative w-full max-w-[400px] md:max-w-none md:w-[85%] aspect-[3/4] border-[16px] lg:border-[20px] border-white shadow-2xl overflow-hidden flex flex-col bg-white">
          <div className="flex-1 bg-slate-200 relative group overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${HERO_IMAGES[currentSlide]})` }}
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply" />
            
            {/* Caption on Image */}
            <div className="absolute bottom-6 left-6 text-white z-10 text-left">
              <p className="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-80">Current Showcase</p>
              <h3 className="text-xl lg:text-2xl font-black uppercase tracking-tight">
                {currentSlide === 0 ? "Modern Sliding Villa" : currentSlide === 1 ? "Premium Casement Estate" : "Sunny Terrace Solarium"}
              </h3>
            </div>
          </div>

          {/* System info bottom bar */}
          <div className="h-24 bg-white p-6 flex items-center justify-between border-t border-slate-100">
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">System Type</span>
              <span className="text-xs lg:text-sm font-black text-slate-900 uppercase">
                {currentSlide === 0 ? "Multi-Track Sliding" : currentSlide === 1 ? "Tilt & Turn Premium" : "Luxury High-Load Lift & Slide"}
              </span>
            </div>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length)}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

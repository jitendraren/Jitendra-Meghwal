import { useState } from "react";
import { motion } from "motion/react";
import { Product } from "../types";
import { ArrowLeft, CheckCircle2, Download, HelpCircle, FileText, Settings, ShieldAlert, Award } from "lucide-react";

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onOpenQuote: (productName: string) => void;
  phone: string;
}

export default function ProductDetailPage({ product, onBack, onOpenQuote, phone }: ProductDetailPageProps) {
  // Curate some slider images using high-quality Unsplash architecture photos as variations
  const sliderImages = [
    product.image,
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
  ];
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="bg-white py-16 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Back navigation */}
        <button
          onClick={onBack}
          className="group mb-10 inline-flex items-center gap-2 rounded-none border-2 border-slate-200 bg-slate-50 px-6 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-700 hover:bg-slate-100 transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 text-brand-blue" />
          Back to Catalogue
        </button>

        {/* Master Detail Grid */}
        <div className="grid gap-12 lg:grid-cols-12 items-start text-left">
          {/* Left Column: Image Slider */}
          <div className="lg:col-span-6 space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[4/3] overflow-hidden rounded-none border-2 border-slate-200 shadow-xl bg-slate-50"
            >
              <img
                src={sliderImages[activeImg]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700"
              />
              <div className="absolute top-4 right-4 rounded-none bg-slate-950/90 border border-white/20 px-4 py-1 text-[10px] font-black text-white tracking-widest uppercase backdrop-blur-md">
                JAMEX PEARL DESIGN
              </div>
            </motion.div>

            {/* Thumbnail Selectors */}
            <div className="flex gap-4">
              {sliderImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`relative aspect-[4/3] w-24 overflow-hidden rounded-none border-2 transition-all cursor-pointer ${
                    activeImg === idx ? "border-brand-blue scale-105" : "border-slate-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="thumb" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            {/* Quality Seals */}
            <div className="rounded-none bg-slate-50 border-2 border-slate-150 p-6 flex flex-col sm:flex-row gap-4 items-center justify-between mt-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-green/10 text-brand-green border border-brand-green/20">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">20 Years Warranty</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Profiles certified durability</p>
                </div>
              </div>
              <div className="border-l border-slate-200 hidden sm:block h-8" />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-none bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">German Technology</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">Multi-chamber engineering</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Product Specs */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="px-3 py-1 bg-green-50 text-brand-green text-[10px] font-black uppercase tracking-widest border border-green-100">
                {product.category} Segment
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
                {product.name}
              </h1>
              <p className="mt-4 text-slate-600 font-medium leading-relaxed text-sm">
                {product.description}
              </p>
            </div>

            {/* Features list */}
            <div>
              <h3 className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-4">Core Performance Features</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-slate-850">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications Grid */}
            <div className="rounded-none border-2 border-slate-150 bg-slate-50 p-6">
              <h3 className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
                <Settings className="h-4 w-4 text-brand-blue" /> Technical Specifications
              </h3>
              <div className="divide-y divide-slate-200/80">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-3 text-xs md:text-sm">
                    <span className="font-black text-slate-500 uppercase text-[10px] tracking-wide">{key}</span>
                    <span className="font-mono text-slate-800 text-right font-black">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Glass & Hardware Segment */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-none border-2 border-slate-155 p-5 bg-white shadow-sm">
                <h4 className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-3">Premium Glass Options</h4>
                <div className="space-y-2">
                  {product.glassOptions.map((opt) => (
                    <div key={opt} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <div className="h-1.5 w-1.5 rounded-none bg-brand-blue" />
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-none border-2 border-slate-155 p-5 bg-white shadow-sm">
                <h4 className="text-[10px] font-black tracking-widest text-slate-400 uppercase mb-3">Heavy Duty Hardware</h4>
                <div className="space-y-2">
                  {product.hardware.map((hw) => (
                    <div key={hw} className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <div className="h-1.5 w-1.5 rounded-none bg-brand-green" />
                      <span>{hw}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onOpenQuote(product.name)}
                className="flex-1 rounded-none bg-brand-blue hover:bg-brand-blue/95 text-white py-4 px-8 font-black text-xs tracking-widest uppercase shadow-md transition-all cursor-pointer"
              >
                Configure & Get Quote
              </button>

              <a
                href={`https://wa.me/91${phone}?text=Hello,%20I%20am%20interested%20in%20SUJLA%20uPVC%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-none border-2 border-brand-green text-brand-green py-4 px-8 font-black hover:bg-brand-green hover:text-white transition-all text-xs tracking-widest uppercase flex items-center justify-center cursor-pointer"
              >
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

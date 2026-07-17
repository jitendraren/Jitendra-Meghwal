import { useState } from "react";
import { motion } from "motion/react";
import { Product } from "../types";
import { ArrowRight, Shield, Volume2, Droplet, Ruler } from "lucide-react";

interface ProductsViewProps {
  products: Product[];
  onSelectProduct: (id: string) => void;
  onOpenQuote: (productName: string) => void;
}

export default function ProductsView({ products, onSelectProduct, onOpenQuote }: ProductsViewProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Windows" | "Doors">("All");

  const filteredProducts = products.filter((p) => {
    if (activeTab === "All") return true;
    return p.category === activeTab;
  });

  return (
    <div className="bg-slate-50 py-20 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Luxury Architecture Catalogue
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
            Masterclass Fenestration Systems
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-base">
            Every window and door is custom built to order, offering absolute durability, elite soundproof thresholds, and German-designed thermal performance.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-none bg-slate-200/60 p-1.5 backdrop-blur-sm">
            {(["All", "Windows", "Doors"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-none px-8 py-3 text-xs font-black tracking-widest uppercase transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-brand-blue text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <motion.div
          layout
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((p) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="group flex flex-col justify-between overflow-hidden rounded-none bg-white border-2 border-slate-100 hover:border-brand-blue shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={p.image}
                  alt={p.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <span className="absolute top-4 left-4 rounded-none bg-white/95 border border-slate-200 px-3.5 py-1 text-[10px] font-black tracking-widest uppercase text-brand-blue shadow-sm">
                  {p.category}
                </span>

                {/* Technical Icons Layer on Hover */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-3 text-xs font-semibold">
                    <span className="flex items-center gap-1 bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-none text-[10px] font-bold tracking-wider uppercase">
                      <Volume2 className="h-3 w-3 text-brand-green" /> 40dB
                    </span>
                    <span className="flex items-center gap-1 bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-none text-[10px] font-bold tracking-wider uppercase">
                      <Droplet className="h-3 w-3 text-brand-blue" /> WaterTight
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-brand-blue uppercase tracking-tight transition-colors">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-slate-500 text-sm line-clamp-2 font-medium">
                    {p.description}
                  </p>

                  {/* Highlights list */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.features.slice(0, 3).map((feat, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 rounded-none bg-slate-50 border border-slate-200 px-2.5 py-1 text-[9px] font-black text-slate-500 uppercase tracking-wide">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    onClick={() => onSelectProduct(p.id)}
                    className="flex items-center gap-1.5 text-xs font-black tracking-widest text-brand-blue uppercase hover:text-brand-green transition-colors cursor-pointer"
                  >
                    View Specs
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => onOpenQuote(p.name)}
                    className="rounded-none bg-brand-green/10 hover:bg-brand-green text-brand-green hover:text-white px-5 py-2.5 text-xs font-black tracking-widest uppercase transition-all duration-300 cursor-pointer"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

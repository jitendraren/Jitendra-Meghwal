import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryItem } from "../types";
import { X, ZoomIn, ZoomOut, Maximize2, ArrowLeft, ArrowRight } from "lucide-react";

interface GalleryViewProps {
  items: GalleryItem[];
}

const CATEGORIES = ["All", "Residential", "Commercial", "Villa", "Hotel", "Office"];

export default function GalleryView({ items }: GalleryViewProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = items.filter((item) => {
    if (activeFilter === "All") return true;
    return item.category.toLowerCase() === activeFilter.toLowerCase();
  });

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="bg-slate-50 py-20 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Elite Craft Showroom
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
            Luxury Masonry Installation Gallery
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-base">
            Witness the immaculate integration of SUJLA uPVC window systems in high-end estates, office hubs, and premium residences.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-none px-6 py-2.5 text-xs font-black tracking-widest uppercase transition-all cursor-pointer ${
                activeFilter === cat
                  ? "bg-brand-blue text-white shadow-md"
                  : "bg-white text-slate-600 border-2 border-slate-100 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              onClick={() => {
                const globalIndex = filteredItems.findIndex((fi) => fi.id === item.id);
                setLightboxIndex(globalIndex);
              }}
              className="group relative mb-6 break-inside-avoid overflow-hidden rounded-none bg-white border-2 border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-none transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-slate-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 rounded-none">
                <Maximize2 className="absolute top-4 right-4 h-5 w-5 text-white bg-black/50 backdrop-blur-sm p-1 rounded-none border border-white/25" />
                <span className="text-[10px] font-black text-brand-green tracking-widest uppercase mb-1">{item.category}</span>
                <h4 className="text-lg font-black text-white tracking-wide uppercase">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 p-4 backdrop-blur-md"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 rounded-none bg-black/60 border border-white/10 p-2.5 text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation and Image Panel */}
              <div className="relative flex w-full max-w-5xl items-center justify-between gap-4">
                {/* Previous */}
                <button
                  onClick={handlePrev}
                  className="rounded-none bg-black/50 border border-white/15 p-3 text-white hover:bg-white/20 transition-all cursor-pointer shrink-0"
                >
                  <ArrowLeft className="h-6 w-6" />
                </button>

                {/* Lightbox Main Image */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative max-h-[70vh] max-w-[80vw] overflow-hidden rounded-none bg-slate-900 border-4 border-slate-800"
                >
                  <img
                    src={filteredItems[lightboxIndex].image}
                    alt={filteredItems[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] object-contain"
                  />
                  {/* Floating Title */}
                  <div className="absolute bottom-0 left-0 right-0 bg-slate-950/90 p-6 text-white backdrop-blur-sm border-t-2 border-slate-800">
                    <span className="px-2.5 py-0.5 bg-brand-green/20 text-brand-green text-[10px] font-black uppercase tracking-widest border border-brand-green/30 inline-block">{filteredItems[lightboxIndex].category}</span>
                    <h3 className="text-xl font-black tracking-tight uppercase mt-2">{filteredItems[lightboxIndex].title}</h3>
                  </div>
                </motion.div>

                {/* Next */}
                <button
                  onClick={handleNext}
                  className="rounded-none bg-black/50 border border-white/15 p-3 text-white hover:bg-white/20 transition-all cursor-pointer shrink-0"
                >
                  <ArrowRight className="h-6 w-6" />
                </button>
              </div>

              {/* Slider Dots - crisp small squares */}
              <div className="mt-8 flex gap-1.5">
                {filteredItems.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    className={`h-2 transition-all cursor-pointer rounded-none ${
                      lightboxIndex === idx ? "w-8 bg-brand-green" : "w-2 bg-white/25"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

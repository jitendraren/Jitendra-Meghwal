import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Download, QrCode, BookOpen, ArrowRight, ArrowLeft, Check } from "lucide-react";

const CATALOG_PAGES = [
  {
    title: "1. Premium Sliding Systems",
    desc: "Detailed dimensions and configuration matrices for 2-Track, 2.5-Track, and 3-Track sliding windows.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
    specs: ["Heavy track profiles", "Nylon/Brass double tandem rollers", "Woolpile wind barriers"]
  },
  {
    title: "2. Elegant Casement Systems",
    desc: "Architectural cross sections of opening-out sashes, multi-point locking bars, and friction stays.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
    specs: ["Co-extruded dual gaskets", "Espagnolette anti-theft gear", "90-deg opening clearance"]
  },
  {
    title: "3. Heavy-Duty Patio & Bifold Doors",
    desc: "Engineering schemes for large-span concertina sliding-folding doors and low-threshold barrier sills.",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
    specs: ["Reinforced corner weldings", "Sash weight capacity up to 120kg", "Argon DGU gas grids"]
  }
];

export default function CatalogueView() {
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleNext = () => {
    setActivePageIndex((prev) => (prev + 1) % CATALOG_PAGES.length);
  };

  const handlePrev = () => {
    setActivePageIndex((prev) => (prev - 1 + CATALOG_PAGES.length) % CATALOG_PAGES.length);
  };

  const triggerDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 4000);
  };

  return (
    <div className="bg-white py-20 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Technical Resource Suite
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
            Online Catalogues & Brochures
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-base">
            Flip through our interactive blueprint catalogue or scan our QR code to download technical specifications directly to your mobile device.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left: Online PDF Book Simulator */}
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-brand-blue" /> Interactive Digital Brochure
            </h3>

            {/* Simulated Flipbook Page */}
            <div className="rounded-none border-2 border-slate-150 bg-slate-50 shadow-lg p-6 md:p-8 relative min-h-[380px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePageIndex}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-8 md:grid-cols-2 items-center text-left"
                >
                  {/* Photo representation */}
                  <div className="aspect-[4/3] rounded-none overflow-hidden shadow border border-slate-250 bg-white">
                    <img
                      src={CATALOG_PAGES[activePageIndex].image}
                      alt={CATALOG_PAGES[activePageIndex].title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Copy specifics */}
                  <div className="space-y-4">
                    <span className="text-[9px] text-brand-blue font-black tracking-widest uppercase bg-blue-50 border border-blue-100 px-2.5 py-0.5 inline-block">Page {activePageIndex + 1} of {CATALOG_PAGES.length}</span>
                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">{CATALOG_PAGES[activePageIndex].title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{CATALOG_PAGES[activePageIndex].desc}</p>
                    
                    {/* Technical key bullet list */}
                    <div className="space-y-1.5 pt-2">
                      {CATALOG_PAGES[activePageIndex].specs.map((spec) => (
                        <div key={spec} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                          <div className="h-1 w-3 rounded-none bg-brand-green" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls bar */}
              <div className="flex items-center justify-between border-t border-slate-250/60 pt-6 mt-8">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1.5 text-xs font-black tracking-widest uppercase text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" /> Previous
                </button>

                <div className="flex gap-1.5">
                  {CATALOG_PAGES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePageIndex(idx)}
                      className={`h-2 transition-all cursor-pointer rounded-none ${
                        activePageIndex === idx ? "w-6 bg-brand-blue" : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="flex items-center gap-1.5 text-xs font-black tracking-widest uppercase text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: QR Code and Direct PDF Download */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-none border-2 border-slate-150 bg-white p-6 shadow-xl text-center space-y-6">
              <div className="h-12 w-12 rounded-none bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto border border-brand-green/20">
                <FileText className="h-6 w-6" />
              </div>

              <div>
                <h4 className="font-black text-lg text-slate-900 uppercase tracking-wide">SUJLA Master Catalogue</h4>
                <p className="text-xs text-slate-500 font-medium mt-1">Full detailed drawings & pricing guidelines</p>
              </div>

              {/* QR Code SVG */}
              <div className="bg-white p-4 rounded-none inline-block border-2 border-slate-200 shadow-inner">
                <svg className="h-36 w-36 mx-auto text-slate-900" viewBox="0 0 100 100">
                  <rect x="10" y="10" width="20" height="20" fill="currentColor" />
                  <rect x="15" y="15" width="10" height="10" fill="white" />
                  <rect x="17" y="17" width="6" height="6" fill="currentColor" />

                  <rect x="70" y="10" width="20" height="20" fill="currentColor" />
                  <rect x="75" y="15" width="10" height="10" fill="white" />
                  <rect x="77" y="17" width="6" height="6" fill="currentColor" />

                  <rect x="10" y="70" width="20" height="20" fill="currentColor" />
                  <rect x="15" y="75" width="10" height="10" fill="white" />
                  <rect x="17" y="77" width="6" height="6" fill="currentColor" />

                  <rect x="40" y="20" width="10" height="5" fill="currentColor" />
                  <rect x="50" y="40" width="10" height="10" fill="currentColor" />
                  <rect x="30" y="50" width="5" height="15" fill="currentColor" />
                  <rect x="60" y="70" width="15" height="5" fill="currentColor" />
                  <rect x="80" y="80" width="10" height="10" fill="currentColor" />
                  <rect x="45" y="75" width="10" height="15" fill="currentColor" />
                </svg>
              </div>

              <div className="space-y-3">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Scan with Mobile to Download</p>
                <button
                  onClick={triggerDownload}
                  className="flex items-center justify-center gap-2 w-full rounded-none bg-brand-blue hover:bg-brand-blue/95 text-white font-black py-3.5 text-xs tracking-widest uppercase shadow-md transition-all cursor-pointer"
                >
                  <Download className="h-4 w-4" /> Download PDF Now
                </button>

                <AnimatePresence>
                  {downloadSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="text-xs text-brand-green font-bold flex items-center justify-center gap-1 bg-green-50 border border-green-200 p-2.5 rounded-none"
                    >
                      <Check className="h-4 w-4" /> Download Started Successfully!
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

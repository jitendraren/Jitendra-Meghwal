import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ColourOption } from "../types";
import { Shield, CheckCircle, HelpCircle, Layers, Sparkles } from "lucide-react";

interface ColourOptionsViewProps {
  colours: ColourOption[];
}

export default function ColourOptionsView({ colours }: ColourOptionsViewProps) {
  const [selectedCol, setSelectedCol] = useState<ColourOption>(colours[1] || colours[0]);

  return (
    <div className="bg-white py-20 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Signature Aesthetics Suite
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
            Premium Laminates & Colour Foils
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-base">
            Our uPVC profiles are layered with world-class German decorative foils that resist fading, peeling, and intense UV radiation, guaranteeing an unbroken luxury finish for 20+ years.
          </p>
        </div>

        {/* Dynamic Display Layout */}
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Side: Interactive Colour Swatches Grid */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-black text-slate-950 uppercase tracking-tight mb-2 flex items-center gap-2">
              <Layers className="h-5 w-5 text-brand-blue" /> Choose Frame Finish
            </h3>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Select any shade to preview its architectural vibe, color classification, and finish attributes:
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {colours.map((col) => (
                <button
                  key={col.name}
                  onClick={() => setSelectedCol(col)}
                  className={`group flex items-center gap-3 rounded-none border-2 p-4 text-left transition-all cursor-pointer ${
                    selectedCol.name === col.name
                      ? "border-brand-blue bg-blue-50/35 shadow-md"
                      : "border-slate-100 bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  {/* Colour Swatch Square */}
                  <div
                    className="h-10 w-10 shrink-0 rounded-none border-2 border-white shadow-inner group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: col.hex }}
                  />
                  <div>
                    <h4 className="font-black text-sm text-slate-900 uppercase tracking-wide leading-tight">{col.name}</h4>
                    <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase">{col.type}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Technical highlight */}
            <div className="rounded-none border border-dashed border-slate-300 p-5 bg-slate-50 text-xs text-slate-500 space-y-2 mt-6">
              <p className="font-black text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-brand-green" /> German Foil Laminates Protection:
              </p>
              <ul className="list-disc pl-4 space-y-1 font-medium">
                <li>Multilayer composition with PVDF coating</li>
                <li>Reflects 80% of solar radiation heat (Cool-Colors)</li>
                <li>Zero-peel bonding under high-heat Rajasthani sun</li>
              </ul>
            </div>
          </div>

          {/* Right Side: Interactive Display Mockup */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCol.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="rounded-none border-2 border-slate-100 bg-white p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Visualizer Frame Preview with thick frame */}
                <div className="relative aspect-video rounded-none overflow-hidden bg-slate-900 border-[12px] md:border-[16px] shadow-lg flex items-center justify-center transition-all" style={{ borderColor: selectedCol.hex }}>
                  {/* Modern Villa background seen through the "framed" view */}
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                    alt="window view"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 text-white rounded-none px-3 py-1 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                    Frame Simulation: {selectedCol.name}
                  </div>
                </div>

                {/* Info and stats */}
                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-widest border border-brand-green/20">
                      {selectedCol.type} Series
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Certified Anti-UV foil</span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-950 uppercase tracking-tight">
                    {selectedCol.name} Architectural Finish
                  </h3>

                  <p className="text-slate-500 font-medium text-sm leading-relaxed">
                    {selectedCol.descr} This premium finish is meticulously applied using hot-melt PUR technology, ensuring the profile completely merges with the visual structure without warping or shrinking.
                  </p>

                  <div className="grid gap-4 sm:grid-cols-3 pt-4 border-t border-slate-100">
                    <div className="text-center p-4 rounded-none bg-slate-50 border border-slate-100">
                      <Sparkles className="h-5 w-5 text-brand-blue mx-auto mb-1" />
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Color Retention</p>
                      <p className="text-xs font-black text-slate-800 uppercase mt-0.5">20+ Years</p>
                    </div>
                    <div className="text-center p-4 rounded-none bg-slate-50 border border-slate-100">
                      <CheckCircle className="h-5 w-5 text-brand-green mx-auto mb-1" />
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Maintenance</p>
                      <p className="text-xs font-black text-slate-800 uppercase mt-0.5">Virtually Zero</p>
                    </div>
                    <div className="text-center p-4 rounded-none bg-slate-50 border border-slate-100">
                      <Layers className="h-5 w-5 text-amber-500 mx-auto mb-1" />
                      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Foil Thickness</p>
                      <p className="text-xs font-black text-slate-800 uppercase mt-0.5">200 Microns</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

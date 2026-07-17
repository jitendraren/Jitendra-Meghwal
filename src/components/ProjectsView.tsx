import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { ProjectItem } from "../types";
import { MapPin, Star, UserCheck, Split, HelpCircle } from "lucide-react";

interface ProjectsViewProps {
  projects: ProjectItem[];
}

export default function ProjectsView({ projects }: ProjectsViewProps) {
  // Before-After Sliders are controlled by individual percentage states
  const [sliderPosition, setSliderPosition] = useState<{ [id: string]: number }>({
    "proj-1": 50,
    "proj-2": 50
  });

  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderMove = (id: string, e: React.MouseEvent | React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    let clientX = 0;

    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const x = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (x / container.width) * 100));
    setSliderPosition((prev) => ({ ...prev, [id]: percentage }));
  };

  return (
    <div className="bg-slate-50 py-20 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Elite Project Handprints
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
            Recent Transformation Projects
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-base">
            See actual replacement projects completed across Rajasthan. Grab the slider handle to swipe and compare old, dusty windows with our airtight uPVC marvels.
          </p>
        </div>

        {/* Before-After Showcase cards */}
        <div className="grid gap-12 lg:grid-cols-2">
          {projects.map((proj) => {
            const pos = sliderPosition[proj.id] !== undefined ? sliderPosition[proj.id] : 50;

            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-none bg-white border-2 border-slate-150 p-6 shadow-md hover:shadow-2xl transition-all duration-300 space-y-6"
              >
                {/* Title and Location */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-950 uppercase tracking-tight">{proj.title}</h3>
                    <p className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 font-bold uppercase tracking-wide">
                      <MapPin className="h-4 w-4 text-brand-green" /> {proj.location}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: proj.rating }).map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Interactive Before-After Slider */}
                <div
                  ref={containerRef}
                  onMouseMove={(e) => handleSliderMove(proj.id, e)}
                  onTouchMove={(e) => handleSliderMove(proj.id, e)}
                  className="relative aspect-video rounded-none overflow-hidden cursor-ew-resize select-none border border-slate-100 bg-slate-100 shadow-inner"
                >
                  {/* After Image (Full Background) */}
                  <img
                    src={proj.afterImage}
                    alt="After installation"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 right-4 bg-brand-blue text-white rounded-none border border-white/20 px-3.5 py-1 text-[10px] font-black tracking-widest uppercase">
                    AFTER: SUJLA uPVC
                  </div>

                  {/* Before Image (Clipped overlay) */}
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${pos}%` }}
                  >
                    <img
                      src={proj.beforeImage}
                      alt="Before installation"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover max-w-none"
                      style={{ width: containerRef.current?.getBoundingClientRect().width }}
                    />
                    <div className="absolute bottom-4 left-4 bg-slate-900 text-white rounded-none border border-white/20 px-3.5 py-1 text-[10px] font-black tracking-widest uppercase">
                      BEFORE: OLD IRON
                    </div>
                  </div>

                  {/* Split slider bar line */}
                  <div
                    className="absolute inset-y-0 w-1 bg-white shadow-lg pointer-events-none"
                    style={{ left: `${pos}%` }}
                  >
                    {/* Handle Pill */}
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-brand-blue text-white shadow-xl flex items-center justify-center border-2 border-white">
                      <Split className="h-4 w-4 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Client Review details */}
                <div className="bg-slate-50 rounded-none p-5 border border-slate-100 space-y-3 text-left">
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="h-5 w-5 text-brand-green" />
                    <span className="font-black text-sm text-slate-800 uppercase tracking-wide">{proj.clientName}</span>
                    <span className="text-[9px] text-slate-400 font-bold uppercase bg-slate-200/40 border border-slate-250 px-2 py-0.5 rounded-none">Verified Client</span>
                  </div>
                  <p className="text-sm text-slate-600 font-medium italic leading-relaxed">
                    "{proj.review}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Video presentation mock banner */}
        <div className="mt-20 rounded-none border-4 border-brand-blue bg-slate-950 p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-left">
          <div className="space-y-4 max-w-xl">
            <span className="px-3 py-1 bg-brand-green/20 text-brand-green text-[10px] font-black uppercase tracking-widest border border-brand-green/30">
              Video Walkthroughs
            </span>
            <h3 className="text-2xl font-black uppercase tracking-tight md:text-3.5xl">Watch our sliding windows survive high wind simulation</h3>
            <p className="text-sm text-slate-300 font-medium leading-relaxed">
              We subject our JAMEX PEARL profile windows to simulated wind-load testing exceeding 150 km/h, showcasing how they prevent drafts and rattling completely.
            </p>
          </div>
          <div className="relative rounded-none overflow-hidden aspect-video w-full max-w-sm border-2 border-white/15 shadow-lg shrink-0 bg-slate-900">
            <img
              src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=500&q=80"
              alt="Wind tunnel video thumbnail"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <button className="h-14 w-14 rounded-full bg-brand-green text-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer">
                <svg className="h-6 w-6 fill-white ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

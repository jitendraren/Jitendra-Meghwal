import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product, GalleryItem, Enquiry, Quotation, ProjectItem, SystemSettings } from "./types";
import HeroSection from "./components/HeroSection";
import AIChatAssistant from "./components/AIChatAssistant";
import ProductsView from "./components/ProductsView";
import ProductDetailPage from "./components/ProductDetailPage";
import GalleryView from "./components/GalleryView";
import ColourOptionsView from "./components/ColourOptionsView";
import ProjectsView from "./components/ProjectsView";
import CatalogueView from "./components/CatalogueView";
import ContactView from "./components/ContactView";
import GetQuoteModal from "./components/GetQuoteModal";
import AdminDashboard from "./components/AdminDashboard";

import {
  Phone, Menu, X, ArrowRight, Shield, Award, Sparkles, HelpCircle, ChevronDown,
  Sun, Moon, Star, Volume2, ShieldAlert, Thermometer, Wind, Eye
} from "lucide-react";

// Bento Grid list for "Why Choose Us"
const BENEFITS = [
  { title: "20 Years Warranty", desc: "Assured profile integrity, non-fading structural stability.", icon: Shield },
  { title: "German Technology", desc: "Multi-chamber lead-free profiles with thick steel cores.", icon: Award },
  { title: "Weather Resistant", desc: "Defies extreme Rajasthani heat up to 50°C and duststorms.", icon: Sun },
  { title: "Water Tight", desc: "Double-seal gaskets prevent water seepage during monsoons.", icon: ShieldAlert },
  { title: "Wind Resistant", desc: "Handles high wind load pressures for elevated high-rises.", icon: Wind },
  { title: "Sound Insulation", desc: "Blocks outside noise by up to 40dB for serene silence.", icon: Volume2 },
  { title: "Energy Efficient", desc: "Excellent thermal insulation reducing HVAC utility bills.", icon: Thermometer },
  { title: "UV Resistant", desc: "Co-extruded PVDF foil resists fading under harsh UV sunrays.", icon: Sun },
  { title: "Termite Free", desc: "100% immune to wood-eating bugs, corrosion, and rust.", icon: Shield },
  { title: "Low Maintenance", desc: "Easy clean surface, needs no painting or wood polishing.", icon: Sparkles },
  { title: "Smooth Sliding", desc: "Double-tandem heavy brass rollers for effortless sliding.", icon: Sparkles },
  { title: "Premium Hardware", desc: "Heavy-duty multi-point Espag keys and crescent locks.", icon: Award }
];

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [settings, setSettings] = useState<SystemSettings | null>(null);

  // Routing and Navigation state
  const [activePage, setActivePage] = useState<string>("home");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<string | undefined>(undefined);

  // Theme support
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Responsive Drawer Menu
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);

  // Fetch full dataset from the server on mount
  const fetchAllData = async () => {
    try {
      const pRes = await fetch("/api/products");
      const pData = await pRes.json();
      setProducts(pData);

      const gRes = await fetch("/api/gallery");
      const gData = await gRes.json();
      setGallery(gData);

      const projRes = await fetch("/api/projects");
      const projData = await projRes.json();
      setProjects(projData);

      const eRes = await fetch("/api/enquiries");
      const eData = await eRes.json();
      setEnquiries(eData);

      const qRes = await fetch("/api/quotations");
      const qData = await qRes.json();
      setQuotations(qData);

      const sRes = await fetch("/api/settings");
      const sData = await sRes.json();
      setSettings(sData);
    } catch (err) {
      console.error("Error loading server-side state", err);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setSelectedProductId(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProduct = (id: string) => {
    setSelectedProductId(id);
    setActivePage("product-detail");
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenQuote = (productName?: string) => {
    setSelectedProductForQuote(productName);
    setIsQuoteOpen(true);
  };

  if (!settings || products.length === 0) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-slate-900 text-white font-sans space-y-4">
        <div className="h-12 w-12 rounded-full border-4 border-brand-green border-t-transparent animate-spin" />
        <h2 className="font-display font-bold tracking-widest text-sm uppercase">SUJLA uPVC Windows</h2>
        <p className="text-xs text-slate-400">Bootstrapping premium architectural rendering suite...</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* 1. Global Announcement Ticker */}
      <div className="bg-brand-blue py-2.5 text-center text-[10px] md:text-xs font-semibold uppercase tracking-widest text-white relative z-50 flex items-center justify-center gap-2 overflow-hidden px-4">
        <Sparkles className="h-4.5 w-4.5 text-brand-green animate-pulse shrink-0" />
        <span>{settings.bannerText}</span>
      </div>

      {/* 2. Mega Menu Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-950/95 border-b border-slate-100 dark:border-slate-900 shadow-sm transition-all">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); handleNavigate("home"); }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-brand-blue flex items-center justify-center rounded-sm">
              <span className="text-white font-black text-xl">S</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-black text-xl tracking-tighter text-brand-blue leading-none dark:text-white">SUJLA</span>
              <span className="text-[9px] tracking-[0.2em] font-bold text-slate-400 uppercase">UPVC Windows</span>
            </div>
          </a>

          {/* Desktop Navigation Links (Bold, uppercase, tracking-widest) */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            <button onClick={() => handleNavigate("home")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "home" ? "text-brand-blue font-black" : ""}`}>Home</button>
            <button onClick={() => handleNavigate("about")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "about" ? "text-brand-blue" : ""}`}>About</button>

            {/* Products Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setShowProductsDropdown(true)}
              onMouseLeave={() => setShowProductsDropdown(false)}
            >
              <button
                onClick={() => handleNavigate("products")}
                className={`flex items-center gap-1 hover:text-brand-blue cursor-pointer transition-colors uppercase ${activePage === "products" || activePage === "product-detail" ? "text-brand-blue font-black" : ""}`}
              >
                Products
                <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
              </button>

              {/* Products Dropdown Box - rectangular, high-contrast */}
              <AnimatePresence>
                {showProductsDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[500px] grid grid-cols-2 gap-4 bg-white dark:bg-slate-900 rounded-none border border-slate-200 dark:border-slate-800 shadow-2xl p-6 z-50 text-xs text-slate-600 dark:text-slate-300"
                  >
                    <div>
                      <h4 className="font-black text-brand-blue dark:text-brand-green tracking-widest uppercase mb-3 text-[10px]">Premium uPVC Windows</h4>
                      <div className="space-y-2">
                        {products.filter((p) => p.category === "Windows").map((p) => (
                          <button
                            key={p.id}
                            onClick={() => handleSelectProduct(p.id)}
                            className="block w-full text-left font-bold hover:text-brand-blue transition-colors cursor-pointer text-[10px] tracking-wider uppercase"
                          >
                            {p.name}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="border-l border-slate-150 dark:border-slate-800 pl-6">
                      <h4 className="font-black text-brand-blue dark:text-brand-green tracking-widest uppercase mb-3 text-[10px]">Premium uPVC Doors</h4>
                      <div className="space-y-2">
                        {products.filter((p) => p.category === "Doors").map((p) => (
                          <button
                            key={p.id}
                            onClick={() => handleSelectProduct(p.id)}
                            className="block w-full text-left font-bold hover:text-brand-blue transition-colors cursor-pointer text-[10px] tracking-wider uppercase"
                          >
                            {p.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => handleNavigate("gallery")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "gallery" ? "text-brand-blue font-black" : ""}`}>Gallery</button>
            <button onClick={() => handleNavigate("projects")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "projects" ? "text-brand-blue font-black" : ""}`}>Projects</button>
            <button onClick={() => handleNavigate("colours")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "colours" ? "text-brand-blue" : ""}`}>Colours</button>
            <button onClick={() => handleNavigate("catalogue")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "catalogue" ? "text-brand-blue font-black" : ""}`}>Catalogue</button>
            <button onClick={() => handleNavigate("contact")} className={`hover:text-brand-blue cursor-pointer transition-colors ${activePage === "contact" ? "text-brand-blue font-black" : ""}`}>Contact</button>
          </nav>

          {/* Action Tools */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850 cursor-pointer"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            <button
              onClick={() => handleOpenQuote()}
              className="px-6 py-2 border-2 border-brand-blue text-brand-blue text-xs font-black uppercase tracking-widest hover:bg-brand-blue hover:text-white dark:text-white dark:border-white dark:hover:bg-white dark:hover:text-slate-950 transition-all rounded-none cursor-pointer"
            >
              Get Quote
            </button>
            
            <button
              onClick={() => handleNavigate("admin")}
              className="px-6 py-2 bg-brand-green text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-green-200/50 dark:shadow-none rounded-none hover:bg-brand-green/90 transition-all cursor-pointer"
            >
              Admin
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-slate-500 dark:text-slate-400"
            >
              {isDarkMode ? <Sun className="h-4.5 w-4.5 text-amber-400" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-800 dark:text-white"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 relative z-30 overflow-hidden font-semibold px-6 py-4 space-y-3 flex flex-col"
          >
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "products", label: "Products Catalog" },
              { id: "gallery", label: "Gallery" },
              { id: "projects", label: "Projects" },
              { id: "colours", label: "Colour Options" },
              { id: "catalogue", label: "Catalogue" },
              { id: "contact", label: "Contact Us" },
              { id: "admin", label: "Admin login" }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                className="w-full text-left py-2 hover:text-brand-blue border-b border-slate-100 dark:border-slate-800 text-sm cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => { handleOpenQuote(); setIsMobileMenuOpen(false); }}
              className="w-full rounded-full bg-brand-blue text-white font-bold py-3 text-xs tracking-wider uppercase text-center mt-2"
            >
              Get Instant Estimate
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Dynamic Views Content Section */}
      <main>
        {/* VIEW: HOME */}
        {activePage === "home" && (
          <div className="space-y-0">
            {/* Full Screen Luxury Hero */}
            <HeroSection onNavigate={handleNavigate} phone={settings.phone} />

            {/* Why Choose Us - Bento Grid of 12 benefits */}
            <section className="bg-white dark:bg-slate-950 py-24 px-6 lg:px-12 border-t border-slate-100 dark:border-slate-900">
              <div className="mx-auto max-w-7xl">
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <span className="px-3 py-1 bg-blue-50 dark:bg-slate-900 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100 dark:border-slate-800">Why Choose Sujla uPVC</span>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 dark:text-white mt-4 tracking-tighter uppercase leading-none">Impeccable Architectural Standards</h2>
                  <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium text-base">Every profile is built with German components, designed to block heat, keep sound outside, and survive high-wind loads indefinitely.</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {BENEFITS.map((b) => {
                    const Icon = b.icon;
                    return (
                      <motion.div
                        key={b.title}
                        whileHover={{ y: -6 }}
                        className="rounded-none border-2 border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/40 p-6 hover:border-brand-blue dark:hover:border-brand-blue hover:shadow-xl transition-all duration-300"
                      >
                        <div className="h-10 w-10 bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-green flex items-center justify-center mb-4 rounded-none">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-wider text-sm">{b.title}</h4>
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">{b.desc}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Quick Projects Preview Slider */}
            <ProjectsView projects={projects} />
          </div>
        )}

        {/* VIEW: ABOUT */}
        {activePage === "about" && (
          <div className="bg-white dark:bg-slate-950 py-24 px-6 lg:px-12 space-y-20">
            <div className="mx-auto max-w-5xl space-y-12">
              <div className="text-center space-y-4">
                <span className="px-3 py-1 bg-blue-50 dark:bg-slate-900 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100 dark:border-slate-800">Heritage of Perfection</span>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-slate-900 dark:text-white uppercase mb-4 leading-none">Sujla uPVC Windows</h1>
                <p className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">An authorized premium partner of JAMEX PEARL profiles. Engineering elite window and door installations across Rajasthan since inception.</p>
              </div>

              {/* Grid illustration */}
              <div className="grid gap-12 md:grid-cols-2 items-center">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
                  alt="Modern uPVC profile"
                  referrerPolicy="no-referrer"
                  className="rounded-none border-[16px] border-white dark:border-slate-900 shadow-2xl"
                />
                <div className="space-y-6">
                  <h3 className="font-black text-2xl text-slate-900 dark:text-white uppercase tracking-tight">Authorized Partner of JAMEX PEARL</h3>
                  <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    By partnering with **JAMEX PEARL**, Sujla UPVC Windows provides robust profile sections optimized with multi-chamber structures. Our profiles include built-in pockets for heavy galvanized steel reinforcements, ensuring high durability.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    We offer a **20-Year Warranty** that assures your frames will never crack, peel, discolor, or warp, even under high desert sun exposures or sandstorms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: PRODUCTS */}
        {activePage === "products" && (
          <ProductsView
            products={products}
            onSelectProduct={handleSelectProduct}
            onOpenQuote={handleOpenQuote}
          />
        )}

        {/* VIEW: PRODUCT DETAIL */}
        {activePage === "product-detail" && selectedProductId && (
          <ProductDetailPage
            product={products.find((p) => p.id === selectedProductId)!}
            onBack={() => handleNavigate("products")}
            onOpenQuote={handleOpenQuote}
            phone={settings.phone}
          />
        )}

        {/* VIEW: GALLERY */}
        {activePage === "gallery" && (
          <GalleryView items={gallery} />
        )}

        {/* VIEW: PROJECTS */}
        {activePage === "projects" && (
          <ProjectsView projects={projects} />
        )}

        {/* VIEW: COLOUR OPTIONS */}
        {activePage === "colours" && (
          <ColourOptionsView colours={[
            { "name": "White", "hex": "#FFFFFF", "type": "Solid", "descr": "Classic pristine gloss white, clean and timeless." },
            { "name": "Golden Oak", "hex": "#B58A3D", "type": "Woodgrain", "descr": "Rich, honey-colored luxury wood texture with deep grains." },
            { "name": "Walnut", "hex": "#5D432C", "type": "Woodgrain", "descr": "Dark, premium earthy wood grain for majestic estate doors." },
            { "name": "Dark Oak", "hex": "#423224", "type": "Woodgrain", "descr": "Deep charcoal-tinted classic Oak texture, rustic elegance." },
            { "name": "Mahogany", "hex": "#4D1D16", "type": "Woodgrain", "descr": "Deep reddish wood aesthetic, matching heritage furniture." },
            { "name": "Anthracite Grey", "hex": "#3E424B", "type": "Solid Matte", "descr": "Ultra-modern, architectural dark grey finish, high design choice." },
            { "name": "Black", "hex": "#121212", "type": "Solid Matte", "descr": "Bold, dramatic black finish for crisp minimalist silhouettes." }
          ]} />
        )}

        {/* VIEW: CATALOGUE */}
        {activePage === "catalogue" && (
          <CatalogueView />
        )}

        {/* VIEW: CONTACT */}
        {activePage === "contact" && (
          <ContactView
            phone={settings.phone}
            email={settings.email}
            address={settings.address}
          />
        )}

        {/* VIEW: ADMIN PANEL */}
        {activePage === "admin" && (
          <AdminDashboard
            products={products}
            gallery={gallery}
            enquiries={enquiries}
            quotations={quotations}
            settings={settings}
            onRefreshData={fetchAllData}
          />
        )}
      </main>

      {/* 4. Brand Footer */}
      <footer className="bg-slate-950 text-white border-t border-slate-800 pt-20 pb-12 font-sans">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand block */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold tracking-tight text-white">SUJLA uPVC</h3>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Premium uPVC Windows & Doors. Authorized partner of **JAMEX PEARL** with a 20-year structural profile warranty. Built to weather extreme climates with German technology.
            </p>
            <div className="flex gap-2">
              <span className="text-[10px] bg-brand-blue/30 text-brand-green font-bold tracking-wider uppercase px-2.5 py-1 rounded">20yr Warranty</span>
              <span className="text-[10px] bg-brand-green/20 text-brand-green font-bold tracking-wider uppercase px-2.5 py-1 rounded">German Tech</span>
            </div>
          </div>

          {/* Products link list */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300">Fenestration Systems</h4>
            <div className="flex flex-col gap-2 text-xs text-slate-400 font-semibold">
              <button onClick={() => handleNavigate("products")} className="hover:text-white text-left cursor-pointer">Sliding Windows</button>
              <button onClick={() => handleNavigate("products")} className="hover:text-white text-left cursor-pointer">Casement Windows</button>
              <button onClick={() => handleNavigate("products")} className="hover:text-white text-left cursor-pointer">Folding Doors</button>
              <button onClick={() => handleNavigate("products")} className="hover:text-white text-left cursor-pointer">Bathroom Doors</button>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300">Quick Navigation</h4>
            <div className="flex flex-col gap-2 text-xs text-slate-400 font-semibold">
              <button onClick={() => handleNavigate("home")} className="hover:text-white text-left cursor-pointer">Home Hub</button>
              <button onClick={() => handleNavigate("about")} className="hover:text-white text-left cursor-pointer">Our Heritage</button>
              <button onClick={() => handleNavigate("gallery")} className="hover:text-white text-left cursor-pointer">Masonry Gallery</button>
              <button onClick={() => handleNavigate("colours")} className="hover:text-white text-left cursor-pointer">Colour Swatches</button>
              <button onClick={() => handleNavigate("catalogue")} className="hover:text-white text-left cursor-pointer">Digital Catalogue</button>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300">Corporate Office</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">{settings.address}</p>
            <p className="text-xs font-bold text-slate-200">Phone: +91 {settings.phone}</p>
            <p className="text-xs font-mono text-slate-400">{settings.email}</p>
          </div>
        </div>

        {/* Footer Credit bottom */}
        <div className="mx-auto max-w-7xl px-6 lg:px-12 border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500">
          <p>© {new Date().getFullYear()} SUJLA UPVC WINDOWS. Authorized partner of JAMEX PEARL. All Rights Reserved.</p>
          <button onClick={() => handleNavigate("admin")} className="hover:text-slate-300 font-bold uppercase mt-2 sm:mt-0 cursor-pointer">Admin Gateway</button>
        </div>
      </footer>

      {/* 5. Floating Fast Action Contact Buttons (Call & WhatsApp) */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
        {/* Call Float */}
        <a
          id="float-call-btn"
          href={`tel:${settings.phone}`}
          className="flex h-12 items-center gap-2 rounded-full bg-brand-blue text-white shadow-xl hover:scale-105 transition-all px-4 py-2 text-xs font-bold uppercase border border-white/10"
        >
          <Phone className="h-5 w-5" />
          <span className="hidden md:inline">Call Executive</span>
        </a>

        {/* WhatsApp Float */}
        <a
          id="float-whatsapp-btn"
          href={`https://wa.me/91${settings.phone}?text=Hello,%20I%20am%20interested%20in%20SUJLA%20uPVC%20Windows!`}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 items-center gap-2 rounded-full bg-brand-green text-white shadow-xl hover:scale-105 transition-all px-4 py-2 text-xs font-bold uppercase border border-white/10"
        >
          <svg className="h-5 w-5 fill-white" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.03 14.113.999 11.992 1c-5.437 0-9.861 4.372-9.865 9.801-.001 1.736.486 3.431 1.413 4.975L2.5 21.5l5.853-1.524z" />
          </svg>
          <span className="hidden md:inline">WhatsApp Enquiry</span>
        </a>
      </div>

      {/* 6. Stateful Instant Quotation Modal Tool */}
      <GetQuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        products={products}
        initialProduct={selectedProductForQuote}
      />

      {/* 7. Floating Gemini uPVC Assistant Widget */}
      <AIChatAssistant />
    </div>
  );
}

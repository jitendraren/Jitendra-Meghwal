import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { X, Calculator, Info, Check, CheckCircle, ShieldAlert, ArrowRight, Upload } from "lucide-react";

interface GetQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  initialProduct?: string;
}

export default function GetQuoteModal({ isOpen, onClose, products, initialProduct }: GetQuoteModalProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product>(
    products.find((p) => p.name === initialProduct) || products[0]
  );

  const [width, setWidth] = useState(48); // in inches
  const [height, setHeight] = useState(48); // in inches
  const [quantity, setQuantity] = useState(1);
  const [glassType, setGlassType] = useState("Clear Glass");
  const [hardware, setHardware] = useState("Standard Locks");
  const [colour, setColour] = useState("White");

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProduct) {
      const found = products.find((p) => p.name === initialProduct);
      if (found) {
        setSelectedProduct(found);
        if (found.glassOptions.length > 0) setGlassType(found.glassOptions[0]);
        if (found.colours.length > 0) setColour(found.colours[0]);
      }
    }
  }, [initialProduct, products]);

  // Pricing calculations
  const basePricePerSqft = selectedProduct ? selectedProduct.basePriceFactor : 450;
  
  // Custom modifiers
  const getGlassModifier = () => {
    if (glassType === "DGU (Double Glazed Unit)" || glassType === "DGU Double Glazing" || glassType === "DGU Soundproof Glass" || glassType === "Sound Insulation Glass") return 150;
    if (glassType === "Toughened Safety Glass" || glassType === "Clear Tempered Glass") return 80;
    if (glassType === "Frosted Glass" || glassType === "Privacy Frosted Glass" || glassType === "Frosted Satin Glass") return 90;
    if (glassType === "Laminated Security Glass" || glassType === "Heavy Tempered Glass") return 220;
    return 0;
  };

  const getColourModifier = () => {
    if (colour === "White") return 0;
    return 120; // Woodgrains or solids premium laminate charge per sqft
  };

  const getHardwareModifier = () => {
    if (hardware === "Multi-point Espagnolette") return 400; // flat charge per window
    return 150;
  };

  const areaSqft = (width * height) / 144;
  const unitPricePerSqft = basePricePerSqft + getGlassModifier() + getColourModifier();
  const rawSubtotal = (areaSqft * unitPricePerSqft * quantity) + (getHardwareModifier() * quantity);

  const subtotal = Math.round(rawSubtotal);
  const cgst = Math.round(subtotal * 0.09); // 9%
  const sgst = Math.round(subtotal * 0.09); // 9%
  const total = subtotal + cgst + sgst; // 18% GST included

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCalculateAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    if (!customerName || !customerPhone) {
      setValidationError("Please provide your name and phone number to generate quotation records.");
      return;
    }

    setIsSubmitting(true);
    const quotationPayload = {
      customerName,
      customerPhone,
      items: [
        {
          productName: selectedProduct.name,
          width,
          height,
          quantity,
          pricePerSqft: unitPricePerSqft,
          glassType,
          hardwareType: hardware,
          colourSelected: colour
        }
      ],
      subtotal,
      cgst,
      sgst,
      total,
      notes,
      imageUploaded: uploadedImage
    };

    try {
      const response = await fetch("/api/quotations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(quotationPayload)
      });

      if (response.ok) {
        // Also register as a general enquiry automatically for admin tracking
        await fetch("/api/enquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: customerName,
            phone: customerPhone,
            type: "Measurement Request",
            productName: selectedProduct.name,
            message: `User calculated quote of ₹${total.toLocaleString("en-IN")} for ${width}x${height} ${selectedProduct.name}. Notes: ${notes}`
          })
        });

        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          onClose();
        }, 5000);
      }
    } catch (err) {
      console.error("Error submitting quotation", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 overflow-y-auto backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-5xl rounded-none bg-white shadow-2xl overflow-hidden border-2 border-slate-950 flex flex-col md:flex-row max-h-[90vh]"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-none bg-slate-100 p-2 text-slate-900 border border-slate-200 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Side: Interactive Specs & Layout preview */}
        <div className="w-full md:w-1/2 bg-slate-50 p-6 md:p-8 overflow-y-auto space-y-6 text-left">
          <div className="flex items-center gap-2 text-brand-blue">
            <Calculator className="h-6 w-6" />
            <h3 className="text-lg font-black uppercase tracking-tight">SUJLA uPVC Quote Engine</h3>
          </div>

          {/* Product Select */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Window/Door Category</label>
            <select
              value={selectedProduct.id}
              onChange={(e) => {
                const found = products.find((p) => p.id === e.target.value);
                if (found) {
                  setSelectedProduct(found);
                  if (found.glassOptions.length > 0) setGlassType(found.glassOptions[0]);
                  if (found.colours.length > 0) setColour(found.colours[0]);
                }
              }}
              className="w-full rounded-none border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-black text-slate-800 uppercase focus:outline-none focus:border-brand-blue"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Measurements */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Width */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black text-slate-500">
                <span className="uppercase">Width: {width} inches</span>
                <span className="text-slate-400">({Math.round(width * 2.54)} cm)</span>
              </div>
              <input
                type="range"
                min="18"
                max="120"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-none appearance-none cursor-pointer accent-brand-blue"
              />
            </div>

            {/* Height */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black text-slate-500">
                <span className="uppercase">Height: {height} inches</span>
                <span className="text-slate-400">({Math.round(height * 2.54)} cm)</span>
              </div>
              <input
                type="range"
                min="18"
                max="120"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-none appearance-none cursor-pointer accent-brand-green"
              />
            </div>
          </div>

          {/* Custom Selection grids */}
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Glass */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Glass Type</label>
              <select
                value={glassType}
                onChange={(e) => setGlassType(e.target.value)}
                className="w-full rounded-none border-2 border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-800 font-bold"
              >
                {selectedProduct.glassOptions.map((gl) => (
                  <option key={gl} value={gl}>
                    {gl}
                  </option>
                ))}
              </select>
            </div>

            {/* Colour */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Frame Laminate</label>
              <select
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                className="w-full rounded-none border-2 border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-800 font-bold"
              >
                {selectedProduct.colours.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            {/* Hardware */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Lock Hardware</label>
              <select
                value={hardware}
                onChange={(e) => setHardware(e.target.value)}
                className="w-full rounded-none border-2 border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-800 font-bold"
              >
                <option value="Standard Locks">Standard Locks</option>
                <option value="Multi-point Espagnolette">Multi-point Espag</option>
              </select>
            </div>
          </div>

          {/* Interactive 2D Frame Blueprint Render */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Structural blueprint Preview (2D)</label>
            <div className="h-44 rounded-none bg-white border-2 border-slate-200 shadow-inner flex items-center justify-center p-4 relative">
              <div
                className="border-8 rounded-none transition-all shadow-md relative flex items-center justify-center"
                style={{
                  width: `${Math.max(25, Math.min(90, (width / 120) * 100))}%`,
                  height: `${Math.max(25, Math.min(90, (height / 120) * 100))}%`,
                  borderColor: colour === "White" ? "#E2E8F0" : colour === "Golden Oak" ? "#B58A3D" : colour === "Walnut" ? "#5D432C" : colour === "Anthracite Grey" ? "#3E424B" : "#121212",
                  backgroundImage: "linear-gradient(rgba(224, 242, 254, 0.4), rgba(186, 230, 253, 0.4))"
                }}
              >
                {/* 2D Window Sashes split render indicator */}
                <div className="absolute inset-y-0 w-1 bg-slate-300 left-1/2 -translate-x-1/2" />
                
                {/* Dimension callouts */}
                <div className="absolute -top-6 text-[10px] font-mono font-bold text-brand-blue">{width}" Width</div>
                <div className="absolute -left-16 text-[10px] font-mono font-bold text-brand-green rotate-270">{height}" Height</div>
                <span className="text-[10px] text-sky-800/80 font-semibold font-sans text-center px-1 z-10">{glassType}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Detailed Quotation Form */}
        <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto space-y-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-200 text-left">
          <AnimatePresence mode="wait">
            {showSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <CheckCircle className="h-16 w-16 text-brand-green" />
                <h4 className="font-black text-2xl text-slate-900 uppercase">Quotation Generated!</h4>
                <p className="text-sm text-slate-500 font-medium max-w-sm">
                  Your premium estimate has been registered under quote reference. Our engineering desk is prepping your free measurement visit. We'll text you soon!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleCalculateAndSubmit} className="space-y-6">
                {/* GST Invoice Details */}
                <div className="rounded-none bg-slate-950 text-white p-5 space-y-4 shadow-md font-mono text-xs border-2 border-slate-900">
                  <div className="flex justify-between border-b border-white/10 pb-2 text-slate-400 font-bold">
                    <span>ESTIMATE PARAMETER</span>
                    <span>PRICE DETAILS</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>{selectedProduct.name}</span>
                    <span>{areaSqft.toFixed(1)} sqft</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Unit Price (Inc Glass + Lam)</span>
                    <span>₹{unitPricePerSqft} / sqft</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Subtotal (Qty {quantity})</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-brand-green font-semibold">
                    <span>CGST (9%)</span>
                    <span>₹{cgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-brand-green font-semibold">
                    <span>SGST (9%)</span>
                    <span>₹{sgst.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-dashed border-white/20 pt-3 text-white">
                    <span>TOTAL ESTIMATE (GST Inc.)</span>
                    <span>₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* User Info */}
                <div className="space-y-4">
                  {validationError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 px-3 py-2 text-xs font-bold rounded-none">
                      {validationError}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Customer Name *</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (validationError) setValidationError(null);
                        }}
                        placeholder="e.g. Devendra Sharma"
                        className="w-full rounded-none border-2 border-slate-200 px-3 py-2 text-xs font-medium focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          if (validationError) setValidationError(null);
                        }}
                        placeholder="e.g. 9928910840"
                        className="w-full rounded-none border-2 border-slate-200 px-3 py-2 text-xs font-medium focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Special Instructions / Site Details</label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Near by Phathak No.5, first floor balcony"
                      className="w-full rounded-none border-2 border-slate-200 px-3 py-2 text-xs font-medium focus:outline-none focus:border-brand-blue"
                    />
                  </div>

                  {/* Image Upload Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase block tracking-wider">Upload Window/Site Image (Optional)</label>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-1.5 cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 px-4 py-2 rounded-none text-xs font-black uppercase tracking-wider transition-all">
                        <Upload className="h-4 w-4" />
                        <span>Browse Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      {uploadedImage && (
                        <div className="flex items-center gap-2">
                          <img src={uploadedImage} alt="Uploaded site preview" className="h-8 w-8 rounded-none object-cover border border-slate-200" />
                          <span className="text-[10px] text-brand-green font-black">LOADED ✓</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-none bg-brand-blue hover:bg-brand-blue/95 text-white font-black py-4 text-xs tracking-widest uppercase shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Generating Quote..." : "Confirm & Send Measurement Request"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

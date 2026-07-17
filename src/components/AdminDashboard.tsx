import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product, GalleryItem, Enquiry, Quotation, SystemSettings } from "../types";
import {
  Lock, LayoutDashboard, FileText, ClipboardList, Package, Image, Settings,
  LogOut, Plus, Trash2, Edit2, CheckCircle, RefreshCw, Printer, AlertCircle, FileSpreadsheet
} from "lucide-react";

interface AdminDashboardProps {
  products: Product[];
  gallery: GalleryItem[];
  enquiries: Enquiry[];
  quotations: Quotation[];
  settings: SystemSettings;
  onRefreshData: () => void;
}

export default function AdminDashboard({
  products,
  gallery,
  enquiries,
  quotations,
  settings,
  onRefreshData
}: AdminDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"enquiries" | "quotations" | "products" | "gallery" | "settings">("enquiries");
  
  // Invoice state
  const [selectedInvoice, setSelectedInvoice] = useState<Quotation | null>(null);

  // CRUD product form
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  // CRUD gallery form
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [newGalleryItem, setNewGalleryItem] = useState({ title: "", category: "Villa", image: "" });

  // Settings form
  const [settingsForm, setSettingsForm] = useState<SystemSettings>(settings);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json();
      if (data.success) {
        setIsAuthenticated(true);
        onRefreshData();
      } else {
        setAuthError(data.error || "Authentication failed.");
      }
    } catch (err) {
      setAuthError("Could not connect to authentication server.");
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: string) => {
    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        onRefreshData();
      }
    } catch (err) {
      console.error("Error updating status", err);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteQuotation = async (id: string) => {
    if (!confirm("Are you sure you want to delete this quotation?")) return;
    try {
      await fetch(`/api/quotations/${id}`, { method: "DELETE" });
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.id) return;

    try {
      const isEdit = products.some((p) => p.id === editingProduct.id);
      const url = isEdit ? `/api/products/${editingProduct.id}` : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProduct)
      });

      if (response.ok) {
        setShowProductModal(false);
        setEditingProduct(null);
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryItem.title || !newGalleryItem.image) return;

    try {
      const response = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGalleryItem)
      });
      if (response.ok) {
        setShowGalleryModal(false);
        setNewGalleryItem({ title: "", category: "Villa", image: "" });
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this gallery item?")) return;
    try {
      await fetch(`/api/gallery/${id}`, { method: "DELETE" });
      onRefreshData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsForm)
      });
      if (response.ok) {
        alert("Global website settings updated successfully!");
        onRefreshData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Login View
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-6 py-20 font-sans">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-md rounded-none border-4 border-slate-950 bg-white p-8 shadow-[8px_8px_0px_0px_rgba(10,74,138,1)] space-y-6 text-left"
        >
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-none border-2 border-brand-blue bg-brand-blue/5 text-brand-blue font-black">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight">Admin Console Access</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Provide credentials to manage uPVC resources</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full rounded-none border-2 border-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white bg-slate-50"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-none border-2 border-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white bg-slate-50"
              />
            </div>

            {authError && (
              <p className="text-xs font-black text-red-600 flex items-center gap-1 uppercase tracking-wide">
                <AlertCircle className="h-4 w-4" /> {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-none bg-brand-blue hover:bg-brand-blue/95 border-2 border-slate-950 text-white font-black py-3.5 text-xs tracking-widest uppercase transition-all cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-[9px] text-slate-500 font-mono font-black uppercase tracking-widest">SUJLA uPVC • SECURE GATEWAY</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-12 px-6 lg:px-12 font-sans min-h-[90vh]">
      <div className="mx-auto max-w-7xl">
        {/* Header bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b-2 border-slate-950 pb-6 mb-8 text-left">
          <div>
            <div className="flex items-center gap-2">
              <LayoutDashboard className="h-5 w-5 text-brand-blue" />
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-950 uppercase tracking-tighter">
                SUJLA ADMIN PORTAL
              </h1>
            </div>
            <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase tracking-wider">Authorized partner console for JAMEX PEARL profile adjustments</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onRefreshData}
              className="flex items-center gap-1.5 rounded-none border-2 border-slate-950 bg-white px-5 py-2.5 text-[10px] font-black uppercase tracking-widest text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" /> Sync Data
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center gap-1.5 rounded-none border-2 border-red-600 bg-red-50 text-red-600 px-5 py-2.5 text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all cursor-pointer"
            >
              <LogOut className="h-4 w-4" /> Log Out
            </button>
          </div>
        </div>

        {/* Tabs Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Navigation drawer */}
          <div className="lg:col-span-3 space-y-1.5 bg-white border-2 border-slate-950 rounded-none p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            {[
              { id: "enquiries", label: "Measurement Enquiries", icon: ClipboardList, count: enquiries.length },
              { id: "quotations", label: "GST Quotations", icon: FileText, count: quotations.length },
              { id: "products", label: "uPVC Profiles", icon: Package, count: products.length },
              { id: "gallery", label: "Gallery Showroom", icon: Image, count: gallery.length },
              { id: "settings", label: "Global Settings", icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    setSelectedInvoice(null);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 text-[10px] font-black tracking-widest uppercase rounded-none border-2 transition-all cursor-pointer ${
                    isActive ? "bg-brand-blue text-white border-brand-blue shadow-md" : "text-slate-600 border-transparent hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </span>
                  {tab.count !== undefined && (
                    <span className={`px-2 py-0.5 border text-[9px] font-mono ${isActive ? "bg-white text-brand-blue border-white" : "bg-slate-100 text-slate-500 border-slate-200"}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main workspace */}
          <div className="lg:col-span-9">
            {/* 1. ENQUIRIES TAB */}
            {activeTab === "enquiries" && (
              <div className="bg-white border-2 border-slate-950 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-6 text-left">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 border-b-2 pb-3 border-slate-950">Pending & Site Measurement Requests</h3>
                
                {enquiries.length === 0 ? (
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider italic">No user requests submitted yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b-2 border-slate-950 text-slate-950 text-[10px] font-black uppercase tracking-widest pb-3">
                          <th className="py-3">Customer</th>
                          <th>Category</th>
                          <th>Product</th>
                          <th>Date</th>
                          <th>Status</th>
                          <th className="text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-xs font-semibold">
                        {enquiries.map((enq) => (
                          <tr key={enq.id} className="hover:bg-slate-50">
                            <td className="py-4 font-black text-slate-900">
                              <p className="text-sm tracking-tight">{enq.name}</p>
                              <p className="text-[10px] text-brand-blue font-mono mt-0.5">{enq.phone}</p>
                            </td>
                            <td>
                              <span className={`px-3 py-1 rounded-none text-[9px] font-black uppercase tracking-widest border ${
                                enq.type === "Measurement Request" ? "bg-brand-blue/10 text-brand-blue border-brand-blue/20" : "bg-slate-100 text-slate-600 border-slate-200"
                              }`}>
                                {enq.type}
                              </span>
                            </td>
                            <td className="text-slate-700 font-bold">{enq.productName || "General Info"}</td>
                            <td className="text-slate-500 font-mono text-[10px]">{new Date(enq.date).toLocaleDateString()}</td>
                            <td>
                              <select
                                value={enq.status}
                                onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                                className={`rounded-none border-2 border-slate-950 px-2 py-1 text-[10px] font-black uppercase tracking-wider ${
                                  enq.status === "Pending" ? "bg-amber-100 text-amber-800 border-amber-200" : "bg-brand-green/15 text-brand-green border-brand-green/30"
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="In-Progress">In-Progress</option>
                                <option value="Completed">Completed</option>
                              </select>
                            </td>
                            <td className="text-right">
                              <button
                                onClick={() => handleDeleteEnquiry(enq.id)}
                                className="text-red-500 hover:text-red-700 p-1 cursor-pointer border border-transparent hover:border-slate-200"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 2. QUOTATIONS TAB */}
            {activeTab === "quotations" && (
              <div className="space-y-6">
                {!selectedInvoice ? (
                  <div className="bg-white border-2 border-slate-950 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-6 text-left">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 border-b-2 pb-3 border-slate-950">Calculated GST Quotations</h3>
                    
                    {quotations.length === 0 ? (
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-wider italic">No instant quotes calculated by users yet.</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b-2 border-slate-950 text-slate-950 text-[10px] font-black uppercase tracking-widest pb-3">
                              <th className="py-3">Invoice Ref</th>
                              <th>Customer</th>
                              <th>Product specs</th>
                              <th>Total (GST Inc.)</th>
                              <th className="text-right">Print / Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 text-xs font-semibold">
                            {quotations.map((q) => (
                              <tr key={q.id} className="hover:bg-slate-50">
                                <td className="py-4 font-mono font-black text-slate-500">#{q.id}</td>
                                <td className="font-black text-slate-900">
                                  <p className="text-sm tracking-tight">{q.customerName}</p>
                                  <p className="text-[10px] text-brand-blue font-mono mt-0.5">{q.customerPhone}</p>
                                </td>
                                <td>
                                  {q.items.map((item, idx) => (
                                    <p key={idx} className="text-slate-700">
                                      {item.productName} ({item.width}x{item.height}")
                                    </p>
                                  ))}
                                </td>
                                <td className="font-black text-brand-green">₹{q.total.toLocaleString("en-IN")}</td>
                                <td className="text-right space-x-2">
                                  <button
                                    onClick={() => setSelectedInvoice(q)}
                                    className="inline-flex items-center gap-1 rounded-none border-2 border-slate-950 bg-brand-blue text-white px-3.5 py-2 text-[9px] font-black tracking-widest uppercase cursor-pointer hover:bg-brand-blue/95 transition-all"
                                  >
                                    <Printer className="h-3.5 w-3.5" /> GST Invoice
                                  </button>
                                  <button
                                    onClick={() => handleDeleteQuotation(q.id)}
                                    className="text-red-500 hover:text-red-700 p-1.5 cursor-pointer border border-transparent hover:border-slate-200"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ) : (
                  // Elegant PDF Letterhead print view
                  <div className="bg-white border-2 border-slate-950 rounded-none p-8 space-y-8 relative text-left">
                    <button
                      onClick={() => setSelectedInvoice(null)}
                      className="absolute top-4 right-4 rounded-none border-2 border-slate-950 bg-slate-50 px-4 py-2 font-black uppercase tracking-widest text-[9px] text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      ← Back
                    </button>

                    {/* Print letterhead trigger */}
                    <div className="flex justify-end gap-3 pb-4 border-b border-slate-200">
                      <button
                        onClick={() => window.print()}
                        className="flex items-center gap-1.5 rounded-none bg-brand-green text-white px-6 py-3 text-xs font-black uppercase tracking-widest border-2 border-slate-950 shadow hover:bg-brand-green/95 cursor-pointer"
                      >
                        <Printer className="h-4 w-4" /> Print GST Invoice
                      </button>
                    </div>

                    {/* Invoice Canvas */}
                    <div className="border-2 border-slate-950 rounded-none p-8 max-w-4xl mx-auto space-y-6 bg-white font-sans shadow-[8px_8px_0px_0px_rgba(0,0,0,0.15)] text-left">
                      {/* Letterhead Header */}
                      <div className="flex justify-between items-start border-b-2 border-slate-950 pb-4">
                        <div>
                          <h2 className="text-2xl sm:text-3xl font-black tracking-tighter text-brand-blue uppercase leading-none">SUJLA UPVC WINDOWS</h2>
                          <p className="text-[10px] font-black text-brand-green uppercase tracking-widest mt-1">Authorized partner of JAMEX PEARL</p>
                          <p className="text-xs font-semibold text-slate-600 mt-2">
                            Near By Phatak No.5, Ladnun Road, Sujangarh, Rajasthan
                          </p>
                          <p className="text-xs font-semibold text-slate-600">Hotline: +91 9928910840 | Email: Jitendrarenjp722@gmail.com</p>
                        </div>
                        <div className="text-right space-y-1">
                          <span className="inline-block bg-green-50 text-brand-green font-black text-[9px] uppercase tracking-widest px-3 py-1 border border-green-100">TAX INVOICE ESTIMATE</span>
                          <p className="text-xs font-mono font-black mt-1 text-slate-850">Ref: #SUJ-{selectedInvoice.id}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase">Date: {new Date(selectedInvoice.date).toLocaleDateString()}</p>
                        </div>
                      </div>

                      {/* Customer Info */}
                      <div className="grid gap-6 sm:grid-cols-2 text-xs font-semibold">
                        <div className="space-y-1 bg-slate-50 p-4 rounded-none border-2 border-slate-200">
                          <p className="font-black text-slate-500 uppercase tracking-widest text-[9px] mb-1">BILLED TO CUSTOMER:</p>
                          <p className="font-black text-sm text-slate-950 uppercase">{selectedInvoice.customerName}</p>
                          <p className="text-slate-600">Phone: +91 {selectedInvoice.customerPhone}</p>
                          <p className="text-slate-600">{selectedInvoice.customerEmail || "No Email Provided"}</p>
                        </div>
                        <div className="space-y-1 p-4 rounded-none border-2 border-slate-200">
                          <p className="font-black text-slate-500 uppercase tracking-widest text-[9px] mb-1">PROJECT METADATA:</p>
                          <p className="text-slate-800 font-bold">Authorized Profile: JAMEX PEARL</p>
                          <p className="text-slate-600">Warranty: 20 Years Profile Integrity</p>
                          <p className="text-slate-600">Remarks: {selectedInvoice.notes || "None Specified"}</p>
                        </div>
                      </div>

                      {/* Table items */}
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b-2 border-slate-950 text-slate-950 font-black uppercase tracking-wider py-2 bg-slate-50">
                            <th className="py-2.5 pl-3 text-[10px] tracking-wider">Profile Item Description</th>
                            <th className="text-[10px] tracking-wider">Dimensions (W x H)</th>
                            <th className="text-center text-[10px] tracking-wider">Qty</th>
                            <th className="text-right pr-3 text-[10px] tracking-wider">Subtotal</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 font-semibold text-slate-800">
                          {selectedInvoice.items.map((item, index) => {
                            const area = (item.width * item.height) / 144;
                            return (
                              <tr key={index}>
                                <td className="py-4 pl-3">
                                  <p className="font-black text-slate-900 uppercase">{item.productName}</p>
                                  <p className="text-[9px] text-slate-500 font-black uppercase mt-0.5">Glass: {item.glassType} | Finish: Laminate Option</p>
                                </td>
                                <td className="font-mono text-[11px]">{item.width} in × {item.height} in ({area.toFixed(1)} sqft)</td>
                                <td className="text-center font-black">{item.quantity}</td>
                                <td className="text-right font-mono pr-3 font-black text-slate-950">₹{(Math.round(area * item.pricePerSqft * item.quantity)).toLocaleString("en-IN")}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      {/* Summary Pricing */}
                      <div className="flex justify-end text-xs pt-4 border-t-2 border-slate-950">
                        <div className="w-64 space-y-2 font-bold text-slate-700">
                          <div className="flex justify-between">
                            <span className="uppercase text-[10px] text-slate-500 tracking-wider">Profile Base Cost</span>
                            <span className="font-mono font-black">₹{selectedInvoice.subtotal.toLocaleString("en-IN")}</span>
                          </div>
                          <div className="flex justify-between text-brand-blue">
                            <span className="uppercase text-[10px] tracking-wider">CGST @ 9%</span>
                            <span className="font-mono font-black">₹{selectedInvoice.cgst.toLocaleString("en-IN")}</span>
                          </div>
                          <div className="flex justify-between text-brand-blue">
                            <span className="uppercase text-[10px] tracking-wider">SGST @ 9%</span>
                            <span className="font-mono font-black">₹{selectedInvoice.sgst.toLocaleString("en-IN")}</span>
                          </div>
                          <div className="flex justify-between text-sm font-black text-slate-950 border-t-2 border-slate-950 pt-2 uppercase tracking-wide">
                            <span>Total Sum</span>
                            <span className="font-mono text-brand-green text-sm font-black">₹{selectedInvoice.total.toLocaleString("en-IN")}</span>
                          </div>
                        </div>
                      </div>

                      {/* Footer Stamp */}
                      <div className="flex justify-between items-end pt-12 text-[10px] text-slate-500 font-semibold">
                        <div>
                          <p className="font-black uppercase tracking-widest text-slate-950 mb-1">TERMS OF SERVICE:</p>
                          <p>1. Prices are valid for 30 days from date of generation.</p>
                          <p>2. Installation includes full JAMEX PEARL specialist deployment.</p>
                        </div>
                        <div className="text-center w-40 border-t-2 border-slate-950 pt-1 text-slate-950 font-black uppercase tracking-widest">
                          <p className="text-brand-blue font-black text-sm py-1.5 uppercase leading-none">SUJLA uPVC</p>
                          Authorized Signatory
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. PRODUCTS TAB (CRUD) */}
            {activeTab === "products" && (
              <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b pb-3 border-slate-100">
                  <h3 className="font-display font-bold text-lg text-slate-900">Manage uPVC Profiles</h3>
                  <button
                    onClick={() => {
                      setEditingProduct({
                        id: "custom-" + Date.now(),
                        name: "New Profile",
                        category: "Windows",
                        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
                        description: "Premium heavy-duty system",
                        features: ["Smooth Glide"],
                        specifications: { "Profile Depth": "60mm" },
                        glassOptions: ["Clear Glass"],
                        hardware: ["Standard locks"],
                        colours: ["White"],
                        applications: ["Villas"],
                        basePriceFactor: 450
                      });
                      setShowProductModal(true);
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-brand-blue text-white px-4 py-2 text-xs font-bold uppercase hover:bg-brand-blue/90 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add Product
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {products.map((p) => (
                    <div key={p.id} className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 bg-slate-50 justify-between">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} referrerPolicy="no-referrer" className="h-10 w-10 rounded object-cover border" />
                        <div>
                          <h4 className="font-bold text-sm text-slate-900">{p.name}</h4>
                          <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">{p.category} • ₹{p.basePriceFactor}/sqft</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingProduct(p);
                            setShowProductModal(true);
                          }}
                          className="p-1.5 text-slate-600 hover:bg-slate-200 rounded cursor-pointer"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded cursor-pointer"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. GALLERY TAB */}
            {activeTab === "gallery" && (
              <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b pb-3 border-slate-100">
                  <h3 className="font-display font-bold text-lg text-slate-900">Manage Showroom Items</h3>
                  <button
                    onClick={() => setShowGalleryModal(true)}
                    className="flex items-center gap-1.5 rounded-full bg-brand-blue text-white px-4 py-2 text-xs font-bold uppercase hover:bg-brand-blue/90 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Upload Item
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {gallery.map((item) => (
                    <div key={item.id} className="relative group rounded-xl overflow-hidden aspect-video bg-slate-100 shadow border">
                      <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleDeleteGalleryItem(item.id)}
                          className="rounded-full bg-red-600 text-white p-2.5 shadow hover:scale-115 active:scale-90 transition-all cursor-pointer"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 bg-slate-900/80 p-2 text-[10px] text-white">
                        <p className="font-bold truncate">{item.title}</p>
                        <p className="text-slate-400 font-mono mt-0.5 uppercase">{item.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. SETTINGS TAB */}
            {activeTab === "settings" && (
              <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm space-y-6">
                <h3 className="font-display font-bold text-lg text-slate-900 border-b pb-3 border-slate-100">Global System Settings</h3>
                
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase">Contact Phone</label>
                      <input
                        type="text"
                        value={settingsForm.phone}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase">Contact Email</label>
                      <input
                        type="email"
                        value={settingsForm.email}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Physical Address</label>
                    <input
                      type="text"
                      value={settingsForm.address}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase">Website Banner Ticker</label>
                    <input
                      type="text"
                      value={settingsForm.bannerText}
                      onChange={(e) => setSettingsForm({ ...settingsForm, bannerText: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="rounded-full bg-brand-blue text-white font-bold py-3 px-8 text-xs tracking-wider uppercase shadow hover:bg-brand-blue/90 cursor-pointer"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      {showProductModal && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl overflow-y-auto max-h-[85vh]">
            <h4 className="font-display font-bold text-lg text-slate-900">Add/Edit Profile Specs</h4>
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <label className="font-bold">ID Key (lowercase hyphens)</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.id || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, id: e.target.value })}
                    className="w-full border rounded p-2"
                  />
                </div>
                <div>
                  <label className="font-bold">Profile Name</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full border rounded p-2"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="font-bold">Category</label>
                <select
                  value={editingProduct.category || "Windows"}
                  onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as any })}
                  className="w-full border rounded p-2"
                >
                  <option value="Windows">Windows</option>
                  <option value="Doors">Doors</option>
                </select>
              </div>

              <div className="text-xs">
                <label className="font-bold">Image URL</label>
                <input
                  type="text"
                  value={editingProduct.image || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                  className="w-full border rounded p-2"
                />
              </div>

              <div className="text-xs">
                <label className="font-bold">Description</label>
                <textarea
                  value={editingProduct.description || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  className="w-full border rounded p-2 resize-none h-20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <label className="font-bold">Base Cost (₹ / sqft)</label>
                  <input
                    type="number"
                    value={editingProduct.basePriceFactor || 450}
                    onChange={(e) => setEditingProduct({ ...editingProduct, basePriceFactor: Number(e.target.value) })}
                    className="w-full border rounded p-2"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="rounded px-4 py-2 border text-slate-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-brand-blue text-white px-4 py-2 cursor-pointer font-bold"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gallery Add Modal */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h4 className="font-display font-bold text-lg text-slate-900">Upload Gallery Image</h4>
            <form onSubmit={handleAddGalleryItem} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold">Display Title</label>
                <input
                  type="text"
                  required
                  value={newGalleryItem.title}
                  onChange={(e) => setNewGalleryItem({ ...newGalleryItem, title: e.target.value })}
                  className="w-full border rounded p-2"
                  placeholder="e.g. Modern Sliding Partition"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold">Category</label>
                <select
                  value={newGalleryItem.category}
                  onChange={(e) => setNewGalleryItem({ ...newGalleryItem, category: e.target.value })}
                  className="w-full border rounded p-2"
                >
                  <option value="Villa">Villa</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Hotel">Hotel</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold">Image Direct Link (Unsplash/Picsum)</label>
                <input
                  type="text"
                  required
                  value={newGalleryItem.image}
                  onChange={(e) => setNewGalleryItem({ ...newGalleryItem, image: e.target.value })}
                  className="w-full border rounded p-2"
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowGalleryModal(false)}
                  className="rounded px-4 py-2 border text-slate-500 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-brand-blue text-white px-4 py-2 cursor-pointer font-bold"
                >
                  Publish Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

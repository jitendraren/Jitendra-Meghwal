import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, CheckCircle2 } from "lucide-react";

interface ContactViewProps {
  phone: string;
  email: string;
  address: string;
}

export default function ContactView({ phone, email, address }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    type: "General Enquiry" as any,
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowSuccess(true);
        setFormData({ name: "", phone: "", email: "", type: "General Enquiry", message: "" });
        setTimeout(() => setShowSuccess(false), 5000);
      }
    } catch (err) {
      console.error("Error submitting enquiry", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 py-20 px-6 lg:px-12 font-sans">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-blue-50 text-brand-blue text-[10px] font-black uppercase tracking-widest border border-blue-100">
            Connect With Our Experts
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 mt-4 tracking-tighter uppercase leading-none">
            Contact Sujla uPVC Windows
          </h2>
          <p className="mt-4 text-slate-500 font-medium text-base">
            Have questions about dimensions, profiles, or pricing? Drop us a message, request a callback, or visit our central showroom in Sujangarh.
          </p>
        </div>

        {/* Master Form and Cards Layout */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left: Contact cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Call */}
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-4 rounded-none bg-white border-2 border-slate-100 p-5 shadow-sm hover:border-brand-blue hover:shadow-2xl transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-brand-blue/10 text-brand-blue shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Direct Hotline</p>
                <p className="font-black text-lg text-slate-900 mt-0.5">+91 {phone}</p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-4 rounded-none bg-white border-2 border-slate-100 p-5 shadow-sm hover:border-brand-blue hover:shadow-2xl transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-brand-green/10 text-brand-green shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div className="overflow-hidden">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Corporate Mail</p>
                <p className="font-black text-sm md:text-base text-slate-900 mt-0.5 truncate">{email}</p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-center gap-4 rounded-none bg-white border-2 border-slate-100 p-5 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-amber-500/10 text-amber-600 shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Showroom Address</p>
                <p className="text-xs md:text-sm text-slate-700 mt-0.5 font-medium leading-relaxed">{address}</p>
              </div>
            </div>

            {/* Working hours */}
            <div className="flex items-center gap-4 rounded-none bg-white border-2 border-slate-100 p-5 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-none bg-purple-500/10 text-purple-600 shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Working Hours</p>
                <p className="text-xs md:text-sm text-slate-700 mt-0.5 font-medium">Monday - Sunday: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-none border-2 border-slate-150 p-8 shadow-xl relative overflow-hidden">
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2 uppercase tracking-tight">
              <MessageSquare className="h-5 w-5 text-brand-blue" /> Send Instant Message
            </h3>

            <AnimatePresence mode="wait">
              {showSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-none bg-brand-green/10 border-2 border-brand-green/20 p-8 text-center space-y-4"
                >
                  <CheckCircle2 className="h-14 w-14 text-brand-green mx-auto" />
                  <h4 className="text-xl font-black text-slate-900 uppercase">Enquiry Received Successfully!</h4>
                  <p className="text-sm text-slate-500 font-medium max-w-md mx-auto">
                    Thank you for contacting Sujla uPVC Windows. Our executive will call you on **+91 {formData.phone || "your number"}** within the next 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jitendra Singh"
                        className="w-full rounded-none border-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9928910840"
                        className="w-full rounded-none border-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Email Address (Optional)</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. customer@gmail.com"
                      className="w-full rounded-none border-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Enquiry Category</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                      className="w-full rounded-none border-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 focus:border-brand-blue focus:bg-white focus:outline-none transition-all"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Measurement Request">Request Site Measurement</option>
                      <option value="Callback">Request Quick Callback</option>
                      <option value="Appointment">Schedule Showroom Visit</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Your Requirements</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify sizes, counts, color woodgrains, or specific door/window models..."
                      className="w-full rounded-none border-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-none bg-brand-blue hover:bg-brand-blue/95 text-white font-black py-4 text-xs tracking-widest uppercase shadow-md transition-all cursor-pointer"
                  >
                    {isSubmitting ? "Sending details..." : "Submit Enquiry"}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Google Maps embed */}
        <div className="mt-20 rounded-none overflow-hidden shadow-lg border-4 border-slate-200 aspect-[21/9] bg-slate-200 relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14144.549244030612!2d74.453392!3d27.7022131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396cb4d59a2f7c03%3A0x6a02b3790ef4396a!2sLadnun%20Rd%2C%20Sujangarh%2C%20Rajasthan%20331507!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

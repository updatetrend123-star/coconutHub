import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, MessageSquare, Mail, MapPin, Sparkles } from 'lucide-react';
import { CoconutImage } from '../types';

interface ContactSectionProps {
  images: CoconutImage[];
  activeThemeColor: string;
}

export default function ContactSection({ images, activeThemeColor }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    figurine: 'all',
    quantity: '1',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simulate high-fidelity network dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      figurine: 'all',
      quantity: '1',
      message: '',
    });
    setIsSuccess(false);
  };

  const choiceNames = [
    "Fresh Green Coconut (Young Cultivar)",
    "Mature Brown Coconut (Rich Dried Husk)",
    "Tropical Jelly Coconut (Delicate Soft Pulp)",
    "Artisanal Husk Coconut (Sun-Cured Fiber)"
  ];

  return (
    <section 
      id="contact" 
      className="relative py-28 px-4 sm:px-8 bg-[#FAF6F0] text-stone-800 overflow-hidden border-t border-stone-250/20"
    >
      {/* Decorative colored glow on the right corresponding to active theme */}
      <div 
        className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full pointer-events-none opacity-[0.06] blur-[120px] transition-all duration-1000"
        style={{ backgroundColor: activeThemeColor }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Left and Right content split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Visual Contact Pitch Side */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span 
                  className="w-1.5 h-6 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: activeThemeColor }}
                />
                <span className="text-xs uppercase font-extrabold tracking-widest text-stone-500">
                  Pre-order Dispatch
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-extrabold font-sans uppercase tracking-tight text-stone-900 mb-4 leading-none">
                Reserve Your <span className="text-transparent bg-clip-text bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${activeThemeColor}, #41352D)` }}>Batch</span>
              </h2>
              <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-medium">
                First edition premium organic cultivars are limited to seasonal batches globally to ensure peak nutritional potency. Complete the Booking Proposal to join our monthly delivery priority list.
              </p>
            </div>

            {/* Quick Contact Points */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white border border-[#9e826b]/20 shadow-sm">
                  <Mail className="w-5 h-5 text-stone-600" />
                </div>
                <div>
                  <span className="text-[10px] text-stone-450 block font-mono uppercase">Direct Concierge</span>
                  <a href="mailto:concierge@cocohub.net" className="text-xs sm:text-sm text-stone-900 font-bold hover:underline">
                    concierge@cocohub.net
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white border border-[#9e826b]/20 shadow-sm">
                  <MapPin className="w-5 h-5 text-stone-600" />
                </div>
                <div>
                  <span className="text-[10px] text-stone-450 block font-mono uppercase">Arable Grove HQ</span>
                  <span className="text-xs sm:text-sm text-stone-900 font-bold">
                    Honolulu, Hawaii, USA
                  </span>
                </div>
              </div>
            </div>

            {/* Aesthetic Fine Print */}
            <div className="p-4 bg-[#FCFAF7] rounded-2xl border border-stone-200">
              <div className="flex gap-3">
                <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-[11.5px] text-stone-600 leading-normal font-medium">
                  Reserving is entirely free of commitments. You will receive a direct notification containing harvest status photos, volume certificate, and custom delivery options once your cultivation cycle is ready.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Form Side */}
          <div className="lg:col-span-7 bg-white border border-[#9e826b]/25 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-[0_12px_45px_rgba(100,75,50,0.03)]">
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name input */}
                    <div>
                      <label htmlFor="res-name" className="block text-[11px] font-mono uppercase text-stone-500 mb-2 font-black">
                        Customer Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Satoshi Nakamoto"
                        className="w-full bg-[#FCFAF7] border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-950 placeholder-stone-400 focus:outline-none focus:border-[#9e826b] transition-colors"
                      />
                    </div>

                    {/* Email input */}
                    <div>
                      <label htmlFor="res-email" className="block text-[11px] font-mono uppercase text-stone-500 mb-2 font-black">
                        Email Address *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="customer@domain.com"
                        className="w-full bg-[#FCFAF7] border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-950 placeholder-stone-400 focus:outline-none focus:border-[#9e826b] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Character selection dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="res-figurine" className="block text-[11px] font-mono uppercase text-stone-500 mb-2 font-black">
                        Cultivar Selection
                      </label>
                      <select
                        id="res-figurine"
                        value={formData.figurine}
                        onChange={(e) => setFormData({ ...formData, figurine: e.target.value })}
                        className="w-full bg-[#FCFAF7] border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-950 focus:outline-none focus:border-[#9e826b] transition-colors select-none cursor-pointer"
                      >
                        <option value="all">Mixed Selection Box (All 4 cultivars)</option>
                        {choiceNames.map((name, i) => (
                          <option key={i} value={name}>{name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Quantity Selector */}
                    <div>
                      <label htmlFor="res-quantity" className="block text-[11px] font-mono uppercase text-stone-500 mb-2 font-black">
                        Crates Requested
                      </label>
                      <select
                        id="res-quantity"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        className="w-full bg-[#FCFAF7] border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-950 focus:outline-none focus:border-[#9e826b] transition-colors select-none cursor-pointer"
                      >
                        {['1', '2', '3', '5', '10+'].map((num) => (
                          <option key={num} value={num}>{num} {num === '1' ? 'Crate (6 items)' : 'Crates'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Custom Message input */}
                  <div>
                    <label htmlFor="res-message" className="block text-[11px] font-mono uppercase text-stone-500 mb-2 font-black">
                      Inquiry Notes / Specific Shipping Requirements
                    </label>
                    <textarea
                      id="res-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your delivery layout preferences, packaging demands, or custom gift requests..."
                      className="w-full bg-[#FCFAF7] border border-stone-200 rounded-xl px-4 py-3 text-sm text-stone-950 placeholder-stone-400 focus:outline-none focus:border-[#9e826b] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-xs font-black uppercase tracking-widest text-white hover:opacity-90 active:scale-95 transition-all cursor-pointer disabled:opacity-50 shadow-md"
                    style={{ backgroundColor: activeThemeColor }}
                  >
                    <span>{isSubmitting ? 'Securing Spot...' : 'Submit Reservation Proposal'}</span>
                    <Send className="w-4 h-4 ml-1" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold uppercase tracking-tight text-stone-900">
                      Reservation Secured!
                    </h4>
                    <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed font-semibold">
                      Thank you, <span className="text-stone-900 font-bold">{formData.name}</span>! We have successfully registered your request for <span className="text-stone-900 font-bold">{formData.figurine === 'all' ? 'the Mixed Selection Box' : formData.figurine}</span> to <span className="text-stone-950 font-bold">{formData.email}</span>. One of our lead curators will reach out shortly once casting starts.
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="px-6 py-2 rounded-xl text-xs font-bold uppercase bg-stone-50 border border-stone-200 hover:bg-stone-100 transition-colors text-stone-600 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Humid footer cred lines */}
        <div className="border-t border-stone-150 mt-20 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-450 uppercase tracking-widest gap-4 font-mono font-bold">
          <span>&copy; {new Date().getFullYear()} COCONUTHUB. All Rights Reserved.</span>
          <span>Crafted for Tropical Connoisseurs Worldwide // v3.0</span>
        </div>

      </div>
    </section>
  );
}


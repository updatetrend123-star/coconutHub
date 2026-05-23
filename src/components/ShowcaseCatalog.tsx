import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Shield, Compass, RotateCcw } from 'lucide-react';
import { CoconutImage } from '../types';

interface ShowcaseCatalogProps {
  images: CoconutImage[];
  activeThemeColor: string;
  activeThemePanel: string;
  onSelectIndex: (index: number) => void;
  activeIndex: number;
}

const COCONUT_DETAIL = [
  {
    name: "Fresh Green Coconut",
    id: "GREEN_COCO_01",
    tagline: "Hydration straight from the tropical canopy",
    aesthetic: "Young, Fresh & Energetic",
    rarity: "Premium Handpicked Harvest",
    specs: { Origin: "Pacific Groves", WaterVolume: "350ml - 480ml", ShellSieving: "Matte Green Husk", NutritionalType: "Electrolyte Dry" },
    personality: "Young coconut selected for maximum mineral content. Perfect for dynamic natural energy recovery.",
  },
  {
    name: "Mature Brown Coconut",
    id: "BROWN_COCO_02",
    tagline: "Deep rich flavor and protein-dense core meat",
    aesthetic: "Nutritious & Rich",
    rarity: "Selected Artisan Crop",
    specs: { Origin: "Sumatran Sands", WaterVolume: "200ml - 300ml", ShellSieving: "Traditional Coir Fibers", NutritionalType: "Fat & Fiber Dense" },
    personality: "The classic weathered look containing delicious cream, organic protein, and high-purity oil essences.",
  },
  {
    name: "Tropical Jelly Coconut",
    id: "YELLOW_COCO_03",
    tagline: "Tender translucent flesh with sweet pristine water",
    aesthetic: "Sweet & Translucent",
    rarity: "Specialty Rare Grow",
    specs: { Origin: "Fijian Lowlands", WaterVolume: "400ml - 520ml", ShellSieving: "Gold-green Soft Layer", NutritionalType: "High Natural Glucose" },
    personality: "Renowned for its jelly-like delicate flesh which is easily scraped and eaten direct from the pod half.",
  },
  {
    name: "Artisanal Husk Coconut",
    id: "MATURE_COCO_04",
    tagline: "Premium quality fiber and ultra-purified water",
    aesthetic: "Earthy & Traditional",
    rarity: "Limited Selection",
    specs: { Origin: "Maldivian Coastlines", WaterVolume: "150ml - 250ml", ShellSieving: "Sun-Cured Coir", NutritionalType: "Organic Concentrated" },
    personality: "A premium specimen heavily aged under sea-breeze sun cycles to yield maximum premium structural shell fibers.",
  },
];

export default function ShowcaseCatalog({
  images,
  activeThemeColor,
  activeThemePanel,
  onSelectIndex,
  activeIndex,
}: ShowcaseCatalogProps) {
  const [selectedSpecTab, setSelectedSpecTab] = useState<'details' | 'specs' | 'lore'>('details');

  return (
    <section 
      id="catalog-showcase" 
      className="relative py-28 px-4 sm:px-8 bg-[#FCFAF7] text-stone-800 overflow-hidden border-t border-stone-200/80"
    >
      {/* Decorative absolute background aura that responds to the chosen carousel theme color */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none opacity-10 blur-[120px] transition-all duration-1000"
        style={{
          backgroundColor: activeThemeColor,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block with visual indicators */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span 
                className="w-1.5 h-6 rounded-full transition-colors duration-500"
                style={{ backgroundColor: activeThemeColor }}
              />
              <span className="text-xs uppercase font-extrabold tracking-widest text-stone-500">
                Cultivar Index
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold font-sans uppercase tracking-tight text-stone-900 mb-4 leading-none">
              Coconut <span className="text-transparent bg-clip-text bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${activeThemeColor}, ${activeThemePanel})`, borderColor: '#0b0909', backgroundColor: '#080303' }}>Atelier</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-medium">
              Explore the four distinct high-yield tropical coconut varieties. Click any cultivar box below to switch the background showcase.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {images.map((img, idx) => (
              <button
                key={idx}
                id={`catalog-picker-val-${idx}`}
                onClick={() => onSelectIndex(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 border text-xs font-semibold uppercase shadow-sm cursor-pointer ${
                  activeIndex === idx
                    ? 'border-stone-800 bg-stone-900 text-white scale-105 font-bold'
                    : 'border-stone-200 bg-white text-stone-600 hover:text-stone-900 hover:border-stone-400'
                }`}
              >
                <span 
                  className="w-3 h-3 rounded-full border border-stone-300" 
                  style={{ backgroundColor: img.bg }}
                />
                Cultivar 0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Visual Showcase Specs Bento Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Interactive Figurine Display Card */}
          <div className="lg:col-span-5 bg-white border border-[#9e826b]/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-[0_12px_30px_rgba(100,75,50,0.03)]">
            
            {/* Dynamic Card Background Accent Ring */}
            <div 
              className="absolute -right-16 -top-16 w-48 h-48 rounded-full opacity-5 blur-xl group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
              style={{ backgroundColor: activeThemeColor }}
            />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono text-stone-500 uppercase tracking-wider">
                  Cultivar Reference // {COCONUT_DETAIL[activeIndex].id}
                </span>
                <span 
                  style={{ color: activeThemeColor, borderColor: `${activeThemeColor}30`, backgroundColor: `${activeThemeColor}10` }}
                  className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border"
                >
                  {COCONUT_DETAIL[activeIndex].rarity.split(' ')[0]}
                </span>
              </div>

              {/* High-quality Centered Active Figurine Preview */}
              <div className="relative h-64 sm:h-72 my-4 flex items-center justify-center p-4">
                <div 
                  className="absolute w-40 h-40 rounded-full blur-[30px] opacity-15 transition-all duration-700"
                  style={{ backgroundColor: activeThemeColor }}
                />
                <motion.img
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.85, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -15 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  src={images[activeIndex].src}
                  alt={COCONUT_DETAIL[activeIndex].name}
                  className="h-full object-cover rounded-2xl relative z-10 filter drop-shadow-[0_12px_24px_rgba(100,75,50,0.12)] pointer-events-none select-none"
                />
              </div>
            </div>

            {/* Micro Selection Controls */}
            <div className="mt-8 border-t border-stone-100 pt-6 flex items-center justify-between">
              <div>
                <span className="text-stone-500 text-xs block mb-1">Active Concept Color</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs text-stone-800 uppercase font-semibold">{activeThemeColor}</span>
                  <div className="w-3.5 h-3.5 rounded-md border border-stone-200" style={{ backgroundColor: activeThemeColor }} />
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-stone-400 font-mono text-xs">V_0{activeIndex + 1} // Organic</span>
              </div>
            </div>
          </div>

          {/* Detailed Specifications Panel Board */}
          <div className="lg:col-span-7 bg-white border border-[#9e826b]/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_12px_30px_rgba(100,75,50,0.03)]">
            <div>
              
              {/* Core Name & Tagline */}
              <div className="mb-6">
                <motion.h4 
                  key={`name-${activeIndex}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-2xl sm:text-4xl font-black text-stone-900 uppercase tracking-tight mb-2"
                >
                  {COCONUT_DETAIL[activeIndex].name}
                </motion.h4>
                <motion.p 
                  key={`tagline-${activeIndex}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="font-bold text-xs sm:text-sm tracking-wide italic"
                  style={{ color: `${activeThemeColor}` }}
                >
                  "{COCONUT_DETAIL[activeIndex].tagline}"
                </motion.p>
              </div>

              {/* Selection Tabs */}
              <div className="flex border-b border-stone-150 gap-6 mb-8">
                {(['details', 'specs', 'lore'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedSpecTab(tab)}
                    className={`pb-3 text-xs uppercase tracking-widest font-extrabold border-b-2 transition-colors duration-200 relative cursor-pointer ${
                      selectedSpecTab === tab
                        ? 'text-stone-900 font-black'
                        : 'text-stone-400 hover:text-stone-700'
                    }`}
                    style={{
                      borderBottomColor: selectedSpecTab === tab ? activeThemeColor : 'transparent'
                    }}
                  >
                    {tab === 'details' ? 'Overview' : tab === 'specs' ? 'Attributes' : 'Growth & Story'}
                  </button>
                ))}
              </div>

              {/* Interactive Tab Contents */}
              <div className="min-h-[160px]">
                <AnimatePresence mode="wait">
                  {selectedSpecTab === 'details' && (
                    <motion.div
                      key="details-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="bg-[#FCFAF7] rounded-2xl p-4 border border-stone-200/50">
                        <span className="text-xs font-mono text-stone-400 uppercase block mb-1">Curing Archetype</span>
                        <p className="text-stone-800 text-sm font-semibold">{COCONUT_DETAIL[activeIndex].aesthetic}</p>
                      </div>
                      
                      <div className="bg-[#FCFAF7] rounded-2xl p-4 border border-stone-200/50">
                        <span className="text-xs font-mono text-stone-400 uppercase block mb-1">Standard Status</span>
                        <p className="text-stone-800 text-sm font-semibold">{COCONUT_DETAIL[activeIndex].rarity}</p>
                      </div>
                    </motion.div>
                  )}

                  {selectedSpecTab === 'specs' && (
                    <motion.div
                      key="specs-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-2 gap-4"
                    >
                      {Object.entries(COCONUT_DETAIL[activeIndex].specs).map(([key, value]) => (
                        <div key={key} className="bg-[#FCFAF7] rounded-2xl p-4 border border-stone-200/50">
                          <span className="text-xs font-mono text-stone-400 uppercase block mb-1">{key}</span>
                          <p className="text-stone-800 text-sm font-semibold capitalize">{value}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {selectedSpecTab === 'lore' && (
                    <motion.div
                      key="lore-tab"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="text-stone-700 text-sm leading-relaxed bg-[#FCFAF7] rounded-2xl p-5 border border-stone-200/50">
                        {COCONUT_DETAIL[activeIndex].personality}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* Quick Action Buttons for Preorder/Inquiry */}
            <div className="mt-8 border-t border-stone-150 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-stone-55 border border-stone-200">
                  <Sparkles className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <span className="text-[10px] text-stone-450 block font-mono uppercase">Premium Husk Guard</span>
                  <span className="text-xs text-stone-800 font-bold">100% Raw &amp; Organic guaranteed</span>
                </div>
              </div>

              <button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all text-center cursor-pointer shadow-md"
                style={{ 
                  backgroundColor: activeThemeColor,
                  color: '#0b0404',
                  borderWidth: '2px',
                  borderColor: '#050708',
                  borderStyle: 'solid'
                }}
              >
                Reserve Your Fresh Batch
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}


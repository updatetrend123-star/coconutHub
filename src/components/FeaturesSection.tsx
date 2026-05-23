import React from 'react';
import { ShieldCheck, Award, Leaf, Droplet } from 'lucide-react';

interface FeaturesSectionProps {
  activeThemeColor: string;
}

export default function FeaturesSection({ activeThemeColor }: FeaturesSectionProps) {
  
  const features = [
    {
      title: "Pure High-Yield Electrolytes",
      description: "Rich in vital post-exercise minerals including active potassium, sodium, and magnesium to revitalize muscles immediately.",
      icon: Droplet,
    },
    {
      title: "Certified Organic Agro-Soil",
      description: "Cultivated in sea spray-enriched volcanic sands free from synthetic chemical additives, heavy metals, or GMO agents.",
      icon: Leaf,
    },
    {
      title: "Natural Sun-Cured Husk",
      description: "Weathered by warm sea breezes and cured naturally in traditional beach beds to achieve optimal coir tension and water protection.",
      icon: Award,
    },
    {
      title: "Fibrous Shock Insulation",
      description: "Protected naturally by heavy, dense layers of organic coir fibers that safeguard water volume against thermal and physical stress during travel.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section 
      id="features" 
      className="relative py-28 px-4 sm:px-8 bg-[#FCFAF7] text-stone-800 overflow-hidden border-t border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span 
              className="w-1.5 h-6 rounded-full transition-colors duration-500"
              style={{ backgroundColor: activeThemeColor }}
            />
            <span className="text-xs uppercase font-extrabold tracking-widest text-stone-500">
              Harvest Standards
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold pb-1 uppercase tracking-tight text-stone-900 mb-4">
            Grown with <span className="text-transparent bg-clip-text bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${activeThemeColor}, #41352D)` }}>Nature's Precision</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-medium">
            COCONUTHUB coconuts are far more than mere fruit—they are premium handpicked cultivars raised under coastal solar rays and hand-inspected for balanced volume and dense nutrients.
          </p>
        </div>

        {/* Features Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat, idx) => {
            const IconComp = feat.icon;
            return (
              <div 
                key={idx}
                className="group relative bg-white hover:bg-[#FAF7F2]/50 p-8 rounded-3xl border border-[#9e826b]/20 hover:border-[#9e826b]/40 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-start shadow-[0_8px_30px_rgba(100,75,50,0.02)]"
              >
                {/* Number visual in top-right */}
                <span className="absolute top-6 right-8 text-2xl font-mono text-stone-100 group-hover:text-stone-200/60 transition-colors select-none font-extrabold">
                  0{idx + 1}
                </span>

                {/* Animated icon holder container */}
                <div 
                  style={{ color: activeThemeColor, borderColor: `${activeThemeColor}30`, backgroundColor: `${activeThemeColor}10` }}
                  className="p-3.5 rounded-2xl border text-stone-800 transition-colors duration-300 flex-shrink-0"
                >
                  <IconComp className="w-6 h-6 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-stone-900">
                    {feat.title}
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-semibold">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


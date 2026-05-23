import React from 'react';
import { MapPin, Clock, Compass } from 'lucide-react';

interface MapSectionProps {
  activeThemeColor: string;
}

export default function MapSection({ activeThemeColor }: MapSectionProps) {
  // Safe URL-encoded embed link pointing to Honolulu, Hawaii
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118943.43572887649!2d-157.9044990924976!3d21.320478796853697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c0018385ec34641%3A0x2f118c71fadce414!2sHonolulu%2C%20HI!5e0!3m2!1sen!2sus!4v1716480000000!5m2!1sen!2sus";

  return (
    <section 
      id="location-map"
      className="relative py-20 px-4 sm:px-8 border-t border-stone-200/60 bg-[#FAF7F2]"
    >
      {/* Decorative tropical ambient light background blur */}
      <div 
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none filter blur-[80px] opacity-10 transition-colors duration-1000"
        style={{ backgroundColor: activeThemeColor }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title Header */}
        <div className="flex flex-col mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: activeThemeColor }}
            />
            <span className="text-xs uppercase font-extrabold tracking-widest text-stone-500">
              Our Location
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold font-sans uppercase tracking-tight text-stone-900 mb-4">
            Visit the <span className="text-transparent bg-clip-text bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${activeThemeColor}, #453225)` }}>Arable Grove</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
            Sourced from the deep volcanic soil arrays and ocean breezes of Oahu. Our headquarters and sorting facility are situated in pristine Honolulu, Hawaii.
          </p>
        </div>

        {/* Dynamic Map and Details Bento Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Information Card Side */}
          <div className="bg-white border border-[#9e826b]/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#9e826b]/40 hover:bg-[#FCFAF7] transition-all duration-300 shadow-[0_12px_30px_rgba(100,75,50,0.02)]">
            
            <div className="space-y-8">
              {/* Brand Indicator */}
              <div className="flex items-center gap-2.5">
                <Compass className="w-5 h-5 flex-shrink-0" style={{ color: activeThemeColor }} />
                <span className="text-xs font-mono text-stone-450 uppercase tracking-widest font-bold">
                  Primary Sorting HQ
                </span>
              </div>

              {/* Location Detail */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FCFAF7] border border-stone-200 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h4 className="text-stone-500 text-xs font-mono uppercase tracking-wider mb-1 font-semibold">
                    Arable Address
                  </h4>
                  <p className="text-stone-900 text-sm sm:text-base font-bold leading-snug">
                    COCONUTHUB Sorting Centers<br />
                    Kalakaua Ave, Honolulu, HI 96815
                  </p>
                </div>
              </div>

              {/* Hours Detail */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FCFAF7] border border-stone-200 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-stone-700" />
                </div>
                <div>
                  <h4 className="text-stone-500 text-xs font-mono uppercase tracking-wider mb-1 font-semibold">
                    Operating Hours
                  </h4>
                  <p className="text-stone-850 text-sm font-semibold leading-relaxed">
                    Monday – Friday: 08:00 AM – 05:00 PM<br />
                    Saturday: 09:00 AM – 02:00 PM HST
                  </p>
                </div>
              </div>

            </div>

            {/* Aesthetic bottom tag */}
            <div className="border-t border-stone-150 pt-6 mt-8 sm:mt-0 text-[10px] font-mono text-stone-450 uppercase tracking-wider font-semibold">
              Latitude: 21.3069° N // Longitude: -157.8583° W
            </div>

          </div>

          {/* Map Frame Container */}
          <div className="lg:col-span-2 w-full h-[350px] sm:h-[450px] rounded-3xl overflow-hidden border border-[#9e826b]/20 shadow-[0_12px_45px_rgba(100,75,50,0.04)] relative bg-[#FAF6F0]">
            <iframe 
              src={mapEmbedUrl}
              className="absolute inset-0 w-full h-full border-0 grayscale opacity-85 contrast-[1.05] select-none"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Coconuthub Honolulu HQ Location Map"
            />
            {/* Visual gradient masking frame lines inside the maps viewport */}
            <div className="absolute inset-0 border-[3px] border-stone-100 pointer-events-none rounded-3xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/5 via-transparent to-stone-900/5 pointer-events-none" />
          </div>

        </div>

      </div>
    </section>
  );
}

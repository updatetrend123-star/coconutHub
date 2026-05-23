import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight, Sliders } from 'lucide-react';
import { motion } from 'motion/react';
import GrainOverlay from './components/GrainOverlay';
import CarouselItem from './components/CarouselItem';
import ShowcaseCatalog from './components/ShowcaseCatalog';
import ReviewsSection from './components/ReviewsSection';
import FeaturesSection from './components/FeaturesSection';
import ContactSection from './components/ContactSection';
import MapSection from './components/MapSection';
import { CoconutImage, CarouselRole } from './types';
import AdminDashboard from './components/AdminDashboard';

const IMAGES: CoconutImage[] = [
  { 
    src: 'https://res.cloudinary.com/dl839apae/image/upload/v1779531558/now_make_the_coconut_slightly_202605231545_xgy41x.jpg', 
    bg: '#F2F6F3', // Fresh water-green off-white (Sage blend)
    panel: '#2D6B3F', // Classic young palm green
    title: 'FRESH GREEN COCONUT',
    tagline: 'Hydration straight from the tropical canopy',
    description: 'Brimming with organic electrolytes and cool minerals. Sourced directly from sustainable coastal groves.'
  },
  { 
    src: 'https://res.cloudinary.com/dl839apae/image/upload/v1779531942/no_middle_coconut_is_not_202605231555_n7jjcw.jpg', 
    bg: '#FAF6F2', // Warm coconut milk creamy white
    panel: '#8C5A36', // Rich toasted brown coir husk
    title: 'MATURE BROWN COCONUT',
    tagline: 'Deep rich flavor and protein-dense core meat',
    description: 'Perfect for pure organic shredded flakes, cold-press nutrient oil, and delicious creamy milk.'
  },
  { 
    src: 'https://res.cloudinary.com/dl839apae/image/upload/v1779531558/now_make_the_coconut_slightly_202605231545_xgy41x.jpg', 
    bg: '#F6F7F0', // Translucent white with a golden jelly drop tint
    panel: '#4B6634', // Tender light olive wood
    title: 'TROPICAL JELLY COCONUT',
    tagline: 'Tender translucent flesh with sweet pristine water',
    description: 'Inspected by hand to ensure precise water density and premium structural shell softness.'
  },
  { 
    src: 'https://res.cloudinary.com/dl839apae/image/upload/v1779531942/no_middle_coconut_is_not_202605231555_n7jjcw.jpg', 
    bg: '#FAF4EB', // Pale sun-cured coir linen white
    panel: '#785135', // Deep roasted cocoa husk wood
    title: 'ARTISANAL HUSK COCONUT',
    tagline: 'Premium quality fiber and ultra-purified water',
    description: 'Meticulously sun-cured for traditional culinary preparations and professional-grade baking uses.'
  },
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Monitor viewport size to toggle coordinates/dimensions safely
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Preload assets on mount
  useEffect(() => {
    IMAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  // Safe cyclic carousel routing logic
  const navigate = useCallback((direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);

    setActiveIndex((prev) => {
      if (direction === 'next') {
        return (prev + 1) % 4;
      } else {
        return (prev + 3) % 4;
      }
    });

    // Release animation look lock after transition completes (650ms)
    setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  }, [isAnimating]);

  // Automatic rotating interval of 3000ms (3 seconds) in hero section
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Handle direct side figurine clicks
  const handleItemClick = (indexOfItem: number) => {
    const roleOfItem = getRoleForIndex(indexOfItem);
    if (roleOfItem === 'left') {
      navigate('prev');
    } else if (roleOfItem === 'right') {
      navigate('next');
    }
  };

  // Keyboard navigation for convenient desktop review
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        navigate('prev');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        navigate('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  // Touch Swipe gestures support for mobile
  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        navigate('next');
      } else {
        navigate('prev');
      }
    }
    touchStartX.current = null;
  };

  // Derive the layout roles based on current active item index
  const getRoleForIndex = (index: number): CarouselRole => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 3) % 4) return 'left';
    if (index === (activeIndex + 1) % 4) return 'right';
    return 'back';
  };

  const currentTheme = IMAGES[activeIndex];

  return (
    <div
      style={{
        backgroundColor: currentTheme.bg,
        transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
        fontFamily: "'Inter', sans-serif",
      }}
      className="relative w-full overflow-hidden"
    >
      <div 
        className="relative w-full overflow-hidden"
        style={{ height: '100vh' }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Dynamic Crossfading Hero Background Images */}
        <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
          {IMAGES.map((item, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-opacity duration-1000 ease-in-out bg-cover bg-center"
              style={{
                backgroundImage: `url(${item.src})`,
                opacity: activeIndex === index ? 0.16 : 0, 
                filter: 'brightness(1.15) saturate(0.85) contrast(0.9)',
              }}
            />
          ))}
          {/* Soft light gradient overlay to blend into solid light color smoothly */}
          <div 
            className="absolute inset-0 transition-all duration-[650ms]" 
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.3) 60%, ${currentTheme.bg})`
            }}
          />
        </div>

        {/* Fractal Noise Grain Overlay Layer */}
        <GrainOverlay />

        {/* 1. Brand Logo Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="absolute top-6 left-4 sm:left-8 z-[60] select-none pointer-events-none"
        >
          <span 
            className="text-xs font-bold uppercase tracking-[0.18em] text-stone-800"
            style={{ textShadow: '0 1px 2px rgba(255,255,255,0.8)' }}
          >
            COCONUTHUB
          </span>
        </motion.div>

        {/* Admin CRM Launch Access Trigger */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="absolute top-4 right-4 sm:top-5 sm:right-8 z-[60]"
        >
          <button
            onClick={() => setIsAdminOpen(true)}
            className="flex items-center gap-2 px-3.5 py-1.8 bg-stone-900 hover:bg-stone-800 active:bg-black text-stone-100 text-xs font-extrabold rounded-full transition-all duration-150 cursor-pointer shadow-md hover:scale-[1.05] active:scale-[0.98] outline-none border border-stone-850"
          >
            <Sliders className="w-3.5 h-3.5 text-emerald-400 rotate-45" />
            <span>ADMIN PORTAL</span>
          </button>
        </motion.div>

        {/* 2. Giant Ghost Text */}
        <div
          className="absolute inset-[13%_0_auto_0] flex items-center justify-center pointer-events-none select-none z-[2]"
        >
          <span
            className="font-anton select-none text-stone-900 leading-none uppercase tracking-[-0.02em] whitespace-nowrap"
            style={{
              fontSize: 'clamp(90px, 28vw, 380px)',
              fontWeight: 900,
              opacity: 0.05, 
              transition: 'opacity 300ms ease',
            }}
          >
            COCONUT
          </span>
        </div>

        {/* 3. Character Carousel Stage */}
        <div className="absolute inset-0 z-[3]">
          {IMAGES.map((item, i) => {
            const role = getRoleForIndex(i);
            return (
              <CarouselItem
                key={i}
                id={`cocohub-item-${i}`}
                src={item.src}
                role={role}
                isMobile={isMobile}
                onClick={() => handleItemClick(i)}
                title={item.title}
              />
            );
          })}
        </div>

        {/* Decorative Active Panel Ring */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full pointer-events-none z-[1] transition-all duration-[650ms] cubic-bezier(0.4,0,0.2,1)"
          style={{
            backgroundColor: currentTheme.panel,
            width: isMobile ? '280px' : '520px',
            height: isMobile ? '280px' : '520px',
            bottom: isMobile ? '22%' : '-150px',
            filter: 'blur(55px)',
            opacity: 0.16, // Softer ambient light bloom
          }}
        />

        {/* 4. Bottom-Left Card Text Content & Navigation Trigger Controls */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24 z-[60] max-w-[320px] text-stone-900 select-none"
        >
          <p
            className="font-extrabold uppercase tracking-widest text-base sm:text-[22px] mb-2 sm:mb-3 leading-tight"
            style={{ letterSpacing: '0.02em', color: currentTheme.panel }}
          >
            {currentTheme.title}
          </p>

          <p className="hidden sm:block text-xs sm:text-sm text-stone-700 leading-[1.6] mb-4 sm:mb-5 font-medium">
            {currentTheme.description}
          </p>

          <div className="flex items-center gap-3 sm:gap-4 mt-1">
            <button
              onClick={() => navigate('prev')}
              aria-label="Previous Cultivar"
              className="group/btn w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 border-stone-800/20 bg-white/40 text-stone-900 cursor-pointer transition-all duration-150 outline-none hover:scale-[1.08] hover:bg-white/80 active:scale-[0.96] hover:border-stone-850 shadow-sm"
            >
              <ArrowLeft className="w-[26px] h-[26px] stroke-[2.25]" />
            </button>
            <button
              onClick={() => navigate('next')}
              aria-label="Next Cultivar"
              className="group/btn w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 border-stone-800/20 bg-white/40 text-stone-900 cursor-pointer transition-all duration-150 outline-none hover:scale-[1.08] hover:bg-white/80 active:scale-[0.96] hover:border-stone-850 shadow-sm"
            >
              <ArrowRight className="w-[26px] h-[26px] stroke-[2.25]" />
            </button>
          </div>
        </motion.div>

        {/* 5. Bottom-Right Action Banner Link */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 z-[60]"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            style={{ letterSpacing: '-0.02em', lineHeight: 1, color: currentTheme.panel }}
            className="group flex items-center gap-2 sm:gap-3 no-underline font-anton font-normal uppercase select-none opacity-95 hover:opacity-100 transition-opacity duration-200"
          >
            <span style={{ fontSize: 'clamp(20px, 4vw, 56px)' }}>
              BOOK CRATE
            </span>
            <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 stroke-[2.25] transform group-hover:translate-x-1.5 transition-transform duration-200" />
          </a>
        </motion.div>
      </div>

      {/* Immersive interactive collectibles catalog */}
      <ShowcaseCatalog
        images={IMAGES}
        activeThemeColor={currentTheme.bg}
        activeThemePanel={currentTheme.panel}
        activeIndex={activeIndex}
        onSelectIndex={(index) => setActiveIndex(index)}
      />

      {/* Collector reviews grid */}
      <ReviewsSection activeThemeColor={currentTheme.bg} />

      {/* Artistry design standards key features list */}
      <FeaturesSection activeThemeColor={currentTheme.bg} />

      {/* Embedded Google Maps Location details */}
      <MapSection activeThemeColor={currentTheme.bg} />

      {/* Pre-order contact reservation dispatcher */}
      <ContactSection images={IMAGES} activeThemeColor={currentTheme.bg} />

      {/* Interactive Admin Portal Workspace */}
      {isAdminOpen && (
        <AdminDashboard 
          onClose={() => setIsAdminOpen(false)} 
          activeThemeColor={currentTheme.bg} 
        />
      )}
    </div>
  );
}

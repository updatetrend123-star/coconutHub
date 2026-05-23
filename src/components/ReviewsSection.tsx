import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, Heart, CheckCircle2, Sliders, ArrowLeft, ArrowRight } from 'lucide-react';

interface ReviewsSectionProps {
  activeThemeColor: string;
}

const REVIEWS_DATA = [
  {
    id: 1,
    name: "Dr. Elena Patel",
    role: "Integrative Nutritionist, Wellness Group",
    rating: 5,
    date: "2 weeks ago",
    comment: "The water volume inside the Fresh Green Coconut is consistently superb—absolutely pure, cool, and rich in organic potassium. It's our clinic's post-training hydration choice.",
    figurineBought: "Fresh Green Coconut",
    helpfulCount: 54,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Chef Marco Silva",
    role: "Pastry Artisan, Botanical Eats",
    rating: 5,
    date: "A month ago",
    comment: "For dense pastries, coconut creams, and vegan custards, the Mature Brown Coconut has such deep, sweet flesh. The coir was cured beautiful and pristine. Excellent quality control.",
    figurineBought: "Mature Brown Coconut",
    helpfulCount: 42,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Kai Kamaka",
    role: "Surf Resort Beverage Director",
    rating: 5,
    date: "A month ago",
    comment: "Our guests always comment on the sweetness of the Tropical Jelly Coconuts. The pulp is delightfully tender and easily scraped. We import full boxes weekly.",
    figurineBought: "Tropical Jelly Coconut",
    helpfulCount: 38,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Anya Rostova",
    role: "Cosmetics Developer, EarthLab",
    rating: 5,
    date: "3 days ago",
    comment: "We cold-press the Artisanal Husk variety to make organic hair formulations. The oil profile is high-grade and clean of contaminants. A rare reliable wholesaler.",
    figurineBought: "Artisanal Husk Coconut",
    helpfulCount: 22,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Dante Rossi",
    role: "Raw Organic Food Enthusiast",
    rating: 4,
    date: "3 weeks ago",
    comment: "So heavy and dense with pristine coconut water. You can literally hear the rich fluid volume when you shake it. Extremely clean packaging too. Wish there was a loyalty subscription coupon!",
    figurineBought: "Fresh Green Coconut",
    helpfulCount: 19,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop",
  }
];

export default function ReviewsSection({ activeThemeColor }: ReviewsSectionProps) {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [likes, setLikes] = useState<Record<number, boolean>>({});
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1); // 1 = forward, -1 = backward

  const toggleLike = (id: number) => {
    setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFilterChange = (newRating: number | 'all') => {
    setFilterRating(newRating);
    setCurrentSlide(0);
    setDirection(1);
  };

  const filteredReviews = filterRating === 'all' 
    ? REVIEWS_DATA 
    : REVIEWS_DATA.filter(r => r.rating === filterRating);

  const slideNext = () => {
    if (filteredReviews.length <= 1) return;
    setDirection(1);
    setCurrentSlide(prev => (prev + 1) % filteredReviews.length);
  };

  const slidePrev = () => {
    if (filteredReviews.length <= 1) return;
    setDirection(-1);
    setCurrentSlide(prev => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  // Keep slice selection validated in case filter changes
  useEffect(() => {
    if (currentSlide >= filteredReviews.length) {
      setCurrentSlide(0);
    }
  }, [filteredReviews, currentSlide]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.96
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 }
      }
    })
  };

  const currentReview = filteredReviews[currentSlide];

  return (
    <section 
      id="reviews" 
      className="relative py-28 px-4 sm:px-8 bg-[#FAF6F0] text-stone-800 overflow-hidden border-t border-stone-250/20"
    >
      {/* Dynamic ambient grid pattern overlay in warm sand shade */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2d9cd_1px,transparent_1px),linear-gradient(to_bottom,#e2d9cd_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header & Rating summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span 
                className="w-1.5 h-6 rounded-full transition-colors duration-500"
                style={{ backgroundColor: activeThemeColor }}
              />
              <span className="text-xs uppercase font-extrabold tracking-widest text-stone-550">
                Customer Feedback
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold pb-1 uppercase tracking-tight text-stone-900 mb-4">
              Cultivar <span className="text-transparent bg-clip-text bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, ${activeThemeColor}, #453225)` }}>Reviews</span>
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
              From organic kitchen tables to luxury tropical resorts, see why global health curators celebrate the purity of COCONUTHUB harvests.
            </p>
          </div>

          {/* Aggregate Stats Card */}
          <div className="bg-white border border-[#9e826b]/20 shadow-sm rounded-2xl p-4 sm:p-5 flex items-center gap-6 min-w-[280px]">
            <div>
              <span className="text-3xl sm:text-4xl font-extrabold text-stone-900 block">4.9</span>
              <span className="text-stone-400 text-xs font-mono uppercase">Avg Score</span>
            </div>
            <div className="flex-1">
              <div className="flex text-amber-500 gap-0.5 mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs text-stone-600 block font-semibold">98.4% Recommend Rate</span>
            </div>
          </div>
        </div>

        {/* Dynamic Reviews Filter Selector */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-stone-500 text-xs uppercase font-mono tracking-wider mr-2 flex items-center gap-1">
            <Sliders className="w-3.5 h-3.5" /> Filter Rating:
          </span>
          <button
            onClick={() => handleFilterChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all whitespace-nowrap cursor-pointer ${
              filterRating === 'all'
                ? 'bg-stone-900 text-white scale-105 shadow-md font-bold'
                : 'bg-white text-stone-600 border border-stone-200 hover:text-stone-900 hover:bg-stone-50'
            }`}
          >
            All Reviews
          </button>
          {[5, 4].map((num) => (
            <button
              key={num}
              onClick={() => handleFilterChange(num)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                filterRating === num
                  ? 'bg-stone-900 text-white scale-105 shadow-md font-bold'
                  : 'bg-white text-stone-600 border border-stone-200 hover:text-stone-900 hover:bg-stone-50'
              }`}
            >
              {num} Stars
            </button>
          ))}
        </div>

        {/* Dynamic Carousel Slide Deck Container */}
        <div className="relative min-h-[360px] sm:min-h-[280px] flex items-center justify-center">
          
          <AnimatePresence mode="wait" custom={direction}>
            {filteredReviews.length > 0 && currentReview ? (
              <motion.div
                key={`${filterRating}-${currentReview.id}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full bg-white border border-[#9e826b]/25 rounded-3xl p-6 sm:p-10 flex flex-col justify-between hover:border-[#9e826b]/45 transition-shadow duration-300 relative group shadow-[0_12px_40px_rgba(100,75,50,0.03)]"
              >
                {/* Visual quote icon ornament (hidden on mobile, styled for selector) */}
                <span className="hidden sm:block absolute right-8 top-8 text-stone-150 transition-colors duration-300">
                  <Quote className="transform rotate-180" style={{ width: '13px', height: '12px' }} />
                </span>

                {/* Content section */}

                <div>
                  {/* Rating Stars and Date block */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex text-amber-500 gap-0.5">
                      {[...Array(currentReview.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                      {[...Array(5 - currentReview.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-stone-200" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-stone-400 uppercase tracking-widest">{currentReview.date}</span>
                  </div>

                  {/* Comment */}
                  <p className="text-stone-800 text-base sm:text-lg leading-relaxed mb-8 font-semibold italic">
                    "{currentReview.comment}"
                  </p>
                </div>

                {/* Writer Info Area */}
                <div className="border-t border-stone-100 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={currentReview.avatar} 
                      alt={currentReview.name}
                      className="w-12 h-12 rounded-full object-cover border border-stone-200 select-none"
                    />
                    <div>
                      <h4 className="text-stone-900 text-sm font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                        {currentReview.name}
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-600/10" />
                      </h4>
                      <p className="text-stone-400 text-[11px] uppercase font-mono tracking-wider">{currentReview.role}</p>
                    </div>
                  </div>

                  {/* Likes block and interactive reaction buttons */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleLike(currentReview.id)}
                      className="p-2 rounded-xl bg-stone-50 border border-stone-200 hover:bg-stone-100 transition-colors text-rose-500 flex items-center gap-2 cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${likes[currentReview.id] ? 'fill-current animate-pulse' : ''}`} />
                      <span className="text-xs font-mono text-stone-600">
                        {currentReview.helpfulCount + (likes[currentReview.id] ? 1 : 0)}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Variety Bought Badge */}
                <div className="absolute top-[-11px] left-8 px-4 py-1 rounded-full text-[10px] font-mono uppercase bg-stone-100 border-2 border-[#9e826b]/20 text-stone-700 shadow-sm leading-none">
                  Variety: {currentReview.figurineBought}
                </div>
              </motion.div>
            ) : (
              <div className="text-stone-400 py-12 text-center text-sm font-mono uppercase">
                No reviews found under this filter option.
              </div>
            )}
          </AnimatePresence>

        </div>

        {/* Carousel Navigation Controller Layout */}
        {filteredReviews.length > 1 && (
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              <button
                onClick={slidePrev}
                aria-label="Previous Review"
                className="w-11 h-11 rounded-full border border-stone-200 bg-white text-stone-800 flex items-center justify-center hover:bg-stone-50 hover:border-stone-300 transition-all active:scale-90 cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={slideNext}
                aria-label="Next Review"
                className="w-11 h-11 rounded-full border border-stone-200 bg-white text-stone-800 flex items-center justify-center hover:bg-stone-50 hover:border-stone-300 transition-all active:scale-90 cursor-pointer shadow-sm"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pagination Bullet Indicators */}
            <div className="flex gap-1.5">
              {filteredReviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentSlide ? 1 : -1);
                    setCurrentSlide(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                    idx === currentSlide ? 'w-6' : 'w-2 bg-stone-250'
                  }`}
                  style={{ backgroundColor: idx === currentSlide ? activeThemeColor : undefined }}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}



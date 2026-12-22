import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';

export default function HeroSlideshow({ onExplore }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero-slideshow"
      className="relative w-full overflow-hidden bg-[#2e2722] select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="品牌主視覺輪播"
    >
      {/* Aspect ratio mirrors Akti Workshop's wide 2:1 editorial banner on desktop, generous height on mobile */}
      <div className="relative h-[460px] sm:h-[520px] lg:h-[600px] xl:h-[640px] w-full">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  isActive ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
              {/* Soft warm espresso scrim matching Akti's subtle 25% overlay for calm readability */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(46,39,34,0.22) 0%, rgba(46,39,34,0.42) 55%, rgba(46,39,34,0.52) 100%)',
                }}
              />

              {/* Centered Editorial Copy (Akti style — calm, unhurried, zero loud badges) */}
              <div className="absolute inset-0 flex items-center justify-center px-6">
                <div className="max-w-2xl text-center text-[#fffdfa] space-y-5">
                  <p className="font-ui-en text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#f4ebe0]/90">
                    {slide.eyebrow}
                  </p>
                  {index === 0 ? (
                    <h1 className="font-serif-jp text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[0.14em] leading-snug drop-shadow-sm">
                      {slide.title}
                    </h1>
                  ) : (
                    <h2 className="font-serif-jp text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[0.14em] leading-snug drop-shadow-sm">
                      {slide.title}
                    </h2>
                  )}
                  <p className="text-sm sm:text-[15px] text-[#faf6f0]/90 leading-[1.95] tracking-[0.06em] max-w-xl mx-auto font-light">
                    {slide.subtitle}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={onExplore}
                      className="inline-flex items-center gap-2 border border-[#fffdfa]/75 px-7 py-2.5 text-xs tracking-[0.22em] text-[#fffdfa] hover:bg-[#fffdfa] hover:text-[#2e2722] transition-colors duration-300 cursor-pointer"
                    >
                      探索手作作品
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Quiet prev/next controls appearing smoothly on hover */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="上一張主視覺"
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center text-[#fffdfa]/80 hover:text-[#fffdfa] bg-[#2e2722]/25 hover:bg-[#2e2722]/45 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="下一張主視覺"
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center text-[#fffdfa]/80 hover:text-[#fffdfa] bg-[#2e2722]/25 hover:bg-[#2e2722]/45 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>

        {/* Bottom-center dot pagination matching Akti Workshop */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`切換至第 ${index + 1} 張`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex
                  ? 'w-2.5 bg-[#fffdfa] border border-[#fffdfa]'
                  : 'w-2.5 bg-transparent border border-[#fffdfa]/75 hover:border-[#fffdfa]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

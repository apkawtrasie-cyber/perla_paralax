'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { drinkVariants } from '@/app/data/variants';
import { Button } from '@/components/ui/button';
import SocialIcons from '@/components/ui/social-icons';
import { ArrowUp, ArrowDown, Loader2 } from 'lucide-react';

export default function HeroSection() {
  const [currentVariantIndex, setCurrentVariantIndex] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const [textOpacity, setTextOpacity] = useState(1);
  const [scrollY, setScrollY] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isAutoPlayingRef = useRef(true);
  
  const activeVariant = drinkVariants[currentVariantIndex];
  
  // Wideo zamiast klatek - znacznie lepsza wydajność i mniejsze zużycie pamięci
  const videoSrc = currentVariantIndex === 0 
    ? '/videos/perla-chmielowa.mp4' 
    : '/videos/perla-miodowa.mp4';

  useEffect(() => {
    setIsVideoLoaded(false);
    isAutoPlayingRef.current = true; // Reset autoplay przy zmianie wariantu
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [videoSrc]);

  // Autoplay po załadowaniu i przy powrocie do zakładki
  useEffect(() => {
    const startAutoplay = () => {
      if (videoRef.current && isVideoLoaded) {
        isAutoPlayingRef.current = true;
        videoRef.current.currentTime = 0; // Start od początku
        const playPromise = videoRef.current.play();
        
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            isAutoPlayingRef.current = false;
          });
        }

        const timeoutId = setTimeout(() => {
          if (isAutoPlayingRef.current && videoRef.current) {
            isAutoPlayingRef.current = false;
            videoRef.current.pause();
            window.dispatchEvent(new Event('scroll'));
          }
        }, 6000);

        return timeoutId;
      }
    };

    // Odtwarzaj przy załadowaniu
    const timeoutId = startAutoplay();

    // Obsługa powrotu do zakładki
    const handleVisibilityChange = () => {
      if (!document.hidden && window.scrollY < 100) {
        // Użytkownik wrócił do zakładki i jest na górze strony
        startAutoplay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isVideoLoaded]);

  // Handle scroll for parallax and video control
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollProgress = Math.max(0, -rect.top);
      setScrollY(scrollProgress);

      // Jeśli użytkownik zacznie scrollować, natychmiast przerywamy autoplay
      if (scrollProgress > 0 && isAutoPlayingRef.current) {
        isAutoPlayingRef.current = false;
        if (videoRef.current) {
          videoRef.current.pause();
        }
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (videoRef.current && isVideoLoaded && !isNaN(videoRef.current.duration)) {
            // Szybszy obrót: 400px przewinięcia = pełny obrót puszki
            const scrollDistanceForFullRotation = 400;
            let scrollFraction = scrollProgress / scrollDistanceForFullRotation;
            
            // Ograniczamy ułamek do zakresu 0 - 1
            scrollFraction = Math.max(0, Math.min(1, scrollFraction));
            
            videoRef.current.currentTime = scrollFraction * videoRef.current.duration;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVideoLoaded]);

  const handleVariantChange = useCallback((newIndex: number) => {
    if (isSwitching || newIndex === currentVariantIndex) return;

    setIsSwitching(true);
    setTextOpacity(0);
    
    setTimeout(() => {
      setCurrentVariantIndex(newIndex);
      setTextOpacity(1);
      setIsSwitching(false);
    }, 400); 
  }, [isSwitching, currentVariantIndex]);

  const nextVariant = useCallback(() => {
    const newIndex = (currentVariantIndex + 1) % drinkVariants.length;
    handleVariantChange(newIndex);
  }, [currentVariantIndex, handleVariantChange]);

  const prevVariant = useCallback(() => {
    const newIndex = (currentVariantIndex - 1 + drinkVariants.length) % drinkVariants.length;
    handleVariantChange(newIndex);
  }, [currentVariantIndex, handleVariantChange]);
  
  const parallaxOffset = scrollY * 0.5;
  const scale = 1 + (scrollY * 0.0003);
  const opacity = Math.max(0, 1 - (scrollY * 0.002));

  return (
    <section ref={sectionRef} className="relative w-full h-[200vh]"> {/* Zwiększono wysokość sekcji by umożliwić przewijanie! */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="relative w-full h-full bg-[#3a1a08]">
          {/* Background color for visual consistency */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#4a240d] via-[#2d1104] to-[#1a0802]" />
          
          {/* Scroll-controlled video */}
          <video
            ref={videoRef}
            src={videoSrc}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: `translateY(${parallaxOffset}px) scale(${scale})`,
              opacity: isVideoLoaded ? opacity : 0,
              transition: 'transform 0.1s ease-out, opacity 0.5s ease-in-out'
            }}
            preload="auto"
            autoPlay
            muted
            playsInline
            onLoadedData={() => setIsVideoLoaded(true)}
            onCanPlay={() => setIsVideoLoaded(true)}
          />
          
          {/* Loading indicator */}
          {!isVideoLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
              <Loader2 className="w-12 h-12 animate-spin text-white" />
            </div>
          )}
          
          <div 
            className="absolute inset-0 bg-black/30 pointer-events-none"
            style={{
              opacity: Math.min(0.8, 0.3 + (scrollY * 0.001))
            }}
          />

          {/* Controls - Mobile */}
          <div className="md:hidden absolute inset-x-0 bottom-6 flex items-center justify-between px-4 text-white z-20">
            <button
              onClick={prevVariant}
              disabled={isSwitching}
              className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors disabled:opacity-50"
            >
              <span className="sr-only">Previous</span>
              <ArrowUp className="w-4 h-4 rotate-[-90deg]" />
            </button>
            <div className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm font-mono text-sm">
              {`${currentVariantIndex + 1}/${drinkVariants.length}`}
            </div>
            <button
              onClick={nextVariant}
              disabled={isSwitching}
              className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors disabled:opacity-50"
            >
              <span className="sr-only">Next</span>
              <ArrowDown className="w-4 h-4 rotate-[-90deg]" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex md:items-center py-8 md:py-0 md:h-full">
          <div
            className="w-full max-w-lg text-white transition-opacity duration-300 md:absolute md:left-4 md:sm:left-6 md:lg:left-8"
            style={{ opacity: textOpacity }}
          >
            <h1 className="font-headline font-black text-5xl sm:text-6xl md:text-9xl uppercase tracking-tighter">
              {activeVariant.name}
            </h1>
            <h2 className="font-headline font-bold text-4xl sm:text-5xl md:text-7xl uppercase text-gray-300 -mt-2 md:-mt-4">
              {activeVariant.subtitle}
            </h2>
            <p className="mt-6 max-w-md text-base text-gray-200">
              {activeVariant.description}
            </p>
            <div className="mt-8 flex items-center space-x-4">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                DODAJ DO
              </Button>
              <Button size="lg" variant="default" className="bg-primary text-primary-foreground">
                KOSZYK
              </Button>
            </div>
          </div>

          {/* Controls - Desktop */}
          <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 items-center space-x-6 text-white">
            <div className="text-right">
              <p className="font-mono text-7xl font-bold transition-opacity duration-300" style={{opacity: textOpacity}}>
                {`0${currentVariantIndex + 1}`}
              </p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2">
              <button onClick={prevVariant} disabled={isSwitching} className="p-2 hover:text-primary transition-colors disabled:opacity-50">
                <span className="sr-only">Previous</span>
                <ArrowUp className="w-4 h-4" />
              </button>
              <div className="h-24 w-px bg-gray-600 relative">
                {isSwitching && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  </div>
                )}
              </div>
              <button onClick={nextVariant} disabled={isSwitching} className="p-2 hover:text-primary transition-colors disabled:opacity-50">
                <span className="sr-only">Next</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2">
            <SocialIcons iconProps={{ className: 'w-5 h-5' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

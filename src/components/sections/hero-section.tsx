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
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  
  const activeVariant = drinkVariants[currentVariantIndex];
  
  const videoSrc = currentVariantIndex === 0 
    ? '/videos/perla-chmielowa.mp4' 
    : '/videos/perla-miodowa.mp4';

  useEffect(() => {
    setIsVideoLoaded(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [videoSrc]);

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

  return (
    <section ref={sectionRef} className="relative w-full md:h-screen min-h-[100svh]">
      <div className="relative md:sticky md:top-0 md:h-screen w-full overflow-hidden">
        <div className="relative w-full h-[100svh] md:absolute md:inset-0 md:h-full">
          {/* Czarne tło */}
          <div className="absolute inset-0 bg-black" />
          
          {/* Video z autoplay i loop */}
          <video
            ref={videoRef}
            src={videoSrc}
            className="absolute inset-0 w-full h-full object-cover"
            preload="auto"
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={() => setIsVideoLoaded(true)}
            onCanPlay={() => setIsVideoLoaded(true)}
          />
          
          {/* Loading indicator */}
          {!isVideoLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
              <Loader2 className="w-12 h-12 animate-spin text-white" />
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/30" />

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
            <h1 className="font-headline font-black text-5xl sm:text-6xl md:text-9xl uppercase tracking-tighter" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
              {activeVariant.name}
            </h1>
            <h2 className="font-headline font-bold text-4xl sm:text-5xl md:text-7xl uppercase text-gray-300 -mt-2 md:-mt-4" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.8)' }}>
              {activeVariant.subtitle}
            </h2>
            <p className="mt-6 max-w-md text-base text-gray-200" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>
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

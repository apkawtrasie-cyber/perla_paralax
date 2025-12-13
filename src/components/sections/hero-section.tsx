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
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const activeVariant = drinkVariants[currentVariantIndex];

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

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.src = activeVariant.videoSrc;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // Auto-play was prevented
          console.error("Video play failed:", error);
        });
      }
    }
  }, [currentVariantIndex, activeVariant.videoSrc]);


  const nextVariant = useCallback(() => {
    const newIndex = (currentVariantIndex + 1) % drinkVariants.length;
    handleVariantChange(newIndex);
  }, [currentVariantIndex, handleVariantChange]);

  const prevVariant = useCallback(() => {
    const newIndex = (currentVariantIndex - 1 + drinkVariants.length) % drinkVariants.length;
    handleVariantChange(newIndex);
  }, [currentVariantIndex, handleVariantChange]);
  
  return (
    <section className="relative w-full h-screen">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
          preload="auto"
          playsInline
          muted
          autoPlay
          loop
        />
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="relative z-10 h-full container mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="absolute left-4 sm:left-6 lg:left-8 w-full max-w-lg text-white transition-opacity duration-300" style={{ opacity: textOpacity }}>
            <h1 className="font-headline font-black text-8xl md:text-9xl uppercase tracking-tighter">
              {activeVariant.name}
            </h1>
            <h2 className="font-headline font-bold text-6xl md:text-7xl uppercase text-gray-300 -mt-4">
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

          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center space-x-6 text-white">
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

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <SocialIcons iconProps={{ className: 'w-5 h-5' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';

interface ScrollAnimationProps {
  frameCount: number;
  frameBasePath: string;
}

export default function ScrollAnimation({ frameCount, frameBasePath }: ScrollAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameNumber = String(i).padStart(3, '0');
      img.src = `${frameBasePath}/frame_${frameNumber}_delay-0.041s.png`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImagesLoaded(true);
        }
      };

      img.onerror = () => {
        const altFrameNumber = String(i).padStart(3, '0');
        img.src = `${frameBasePath}/frame_${altFrameNumber}_delay-0.042s.png`;
      };

      loadedImages.push(img);
    }

    setImages(loadedImages);
  }, [frameCount, frameBasePath]);

  useEffect(() => {
    if (!imagesLoaded || images.length === 0) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const updateCanvas = (index: number) => {
      if (images[index]) {
        canvas.width = images[index].width;
        canvas.height = images[index].height;
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(images[index], 0, 0);
      }
    };

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScrollTop = document.body.scrollHeight - window.innerHeight;
      const scrollFraction = scrollTop / maxScrollTop;
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
      );

      requestAnimationFrame(() => updateCanvas(frameIndex));
    };

    updateCanvas(0);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [images, imagesLoaded, frameCount]);

  return (
    <div ref={containerRef} className="sticky top-0 h-screen w-full overflow-hidden bg-black">
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-900 via-amber-800 to-amber-950">
          <div className="text-white text-center">
            <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-lg font-semibold">Ładowanie animacji...</p>
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full max-h-full object-contain"
        style={{ opacity: imagesLoaded ? 1 : 0 }}
      />
    </div>
  );
}

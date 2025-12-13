'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import SocialIcons from '@/components/ui/social-icons';
import { Skeleton } from '@/components/ui/skeleton';

const FooterContent = () => {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
      <div className="flex justify-center mb-4">
        <SocialIcons />
      </div>
      <p className="text-sm">
        {`© ${year} Perła - Browary Lubelskie S.A. Wszelkie prawa zastrzeżone.`}
      </p>
      <p className="text-xs mt-2">
        Pij odpowiedzialnie. Zawartość przeznaczona tylko dla osób pełnoletnich.
      </p>
    </div>
  );
};

const FooterSkeleton = () => (
  <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
    <div className="h-[92px] flex flex-col justify-center">
      <div className="flex justify-center mb-4">
        <div className="flex space-x-4">
          <Skeleton className="w-5 h-5 rounded-full" />
          <Skeleton className="w-5 h-5 rounded-full" />
          <Skeleton className="w-5 h-5 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-4 w-1/2 mx-auto" />
      <Skeleton className="h-3 w-3/4 mx-auto mt-2" />
    </div>
  </div>
);

const DynamicFooterContent = dynamic(() => Promise.resolve(FooterContent), {
  ssr: false,
  loading: () => <FooterSkeleton />,
});

export default function Footer() {
  return (
    <footer className="bg-card py-8" suppressHydrationWarning>
      <DynamicFooterContent />
    </footer>
  );
}

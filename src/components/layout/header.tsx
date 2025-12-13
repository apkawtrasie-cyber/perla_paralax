'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import dynamic from 'next/dynamic';

const navLinks = [
  { name: 'Produkt', id: 'product' },
  { name: 'Składniki', id: 'ingredients' },
  { name: 'Wartości', id: 'nutrition' },
  { name: 'Recenzje', id: 'reviews' },
  { name: 'FAQ', id: 'faq' },
  { name: 'CTA', id: 'cta' },
  { name: 'Kontakt', id: 'contact' },
];

const HeaderContent = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);

      let currentSection: string | null = null;
      const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);

      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = section.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClass = isScrolled
    ? 'bg-black/80 backdrop-blur-sm'
    : 'bg-transparent';

  return (
    <div
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        headerClass
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold font-headline text-primary">
              Perła S.A.
            </a>
          </div>
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-6">
              {navLinks.map(link => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={cn(
                      'text-sm font-medium transition-colors duration-200 relative',
                      activeSection === link.id
                        ? 'text-primary'
                        : 'text-gray-300 hover:text-primary'
                    )}
                  >
                    {link.name}
                    {activeSection === link.id && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full"></span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

const HeaderSkeleton = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold font-headline text-primary">
              Perła S.A.
            </div>
          </div>
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-6">
              {navLinks.map(link => (
                <li key={link.id}>
                  <Skeleton className="w-16 h-4" />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

const DynamicHeaderContent = dynamic(() => Promise.resolve(HeaderContent), {
  ssr: false,
  loading: () => <HeaderSkeleton />,
});

export default function Header() {
  return <header suppressHydrationWarning><DynamicHeaderContent /></header>;
}

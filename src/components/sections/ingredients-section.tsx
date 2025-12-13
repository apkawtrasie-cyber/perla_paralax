import { ingredients } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="relative py-20 sm:py-28 overflow-hidden min-h-[100svh]">
      <video
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        preload="metadata"
        playsInline
        muted
        autoPlay
        loop
        controls={false}
        disablePictureInPicture
      >
        <source
          src="https://firebasestorage.googleapis.com/v0/b/studio-6100845180-60ae5.firebasestorage.app/o/chmiel_film.webm?alt=media&token=b1528979-faab-4a3b-9cfa-5fa799c2e708"
          type="video/webm"
        />
      </video>
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl font-bold text-primary">
            Składniki Najwyższej Jakości
          </h2>
          <p className="text-lg text-gray-200 mt-4 max-w-2xl mx-auto">
            Sekret naszego smaku tkwi w starannie dobranych, naturalnych składnikach.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="p-6 bg-black/20 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
              <div className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold font-headline text-white">{ingredient.name}</h3>
                  <p className="text-gray-200 mt-2">{ingredient.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ingredients } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

export default function IngredientsSection() {
  return (
    <section id="ingredients" className="py-20 sm:py-28 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl font-bold text-primary">
            Składniki Najwyższej Jakości
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Sekret naszego smaku tkwi w starannie dobranych, naturalnych składnikach.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="p-6 bg-card rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
              <div className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold font-headline">{ingredient.name}</h3>
                  <p className="text-muted-foreground mt-2">{ingredient.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

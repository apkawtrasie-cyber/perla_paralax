import { nutritionFacts } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export default function NutritionSection() {
  return (
    <section id="nutrition" className="py-20 sm:py-28 bg-card min-h-[100svh]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="border-4 border-primary p-4 sm:p-6 bg-background rounded-lg">
            <h2 className="text-4xl font-black font-headline tracking-tighter">Wartości Odżywcze</h2>
            <p className="text-sm font-medium">Wielkość porcji: {nutritionFacts.servingSize}</p>
            <Separator className="my-2 h-1 bg-primary" />
            <div className="flex justify-between items-end">
              <p className="font-bold">Ilość w porcji</p>
              <h3 className="text-3xl font-black font-headline">Kalorie <span className="font-sans font-bold">{nutritionFacts.calories}</span></h3>
            </div>
            <Separator className="my-2 h-0.5 bg-primary" />
            <div className="text-right font-bold text-sm">% Wartość dzienna*</div>
            <Separator className="my-1" />
            {nutritionFacts.facts.map((fact, index) => (
              <div key={index}>
                <div className="flex justify-between items-center text-sm">
                  <p><span className="font-bold">{fact.nutrient}</span> {fact.amount}</p>
                  <p className="font-bold">{fact.dailyValue}</p>
                </div>
                <Separator className="my-1" />
              </div>
            ))}
            <Separator className="my-2 h-1 bg-primary" />
            <p className="text-xs text-muted-foreground">
              *Procentowe dzienne wartości oparte są na diecie 2000 kalorii.
            </p>
            <p className="text-xs text-muted-foreground mt-2">{nutritionFacts.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

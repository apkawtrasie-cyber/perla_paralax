'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateCtaImageAction } from '@/app/actions';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CtaImageSection() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const drinkName = "Piwo chmielowa";

  const handleGenerateImage = async () => {
    setIsLoading(true);
    setImageUrl(null);
    const result = await generateCtaImageAction(drinkName);
    setIsLoading(false);
    
    if (result.imageUrl) {
      setImageUrl(result.imageUrl);
    } else {
      toast({
        variant: "destructive",
        title: "Błąd Generowania Obrazu",
        description: result.error,
      });
    }
  };

  return (
    <section id="cta" className="py-20 sm:py-28 bg-card min-h-[100svh]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl font-bold text-primary">
            Wygeneruj Obraz CTA
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Stwórz unikalny, przyciągający wzrok obraz produktu za pomocą AI.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <Card className="bg-black border-border">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Obraz Produktu w Stylu Pop-Art</CardTitle>
              <CardDescription>
                Kliknij przycisk, aby wygenerować kwadratowy obraz puszki {drinkName} w nowoczesnym stylu.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                AI stworzy obraz z żywymi kolorami, wysokim kontrastem i czystym tłem, idealny do kampanii marketingowych i mediów społecznościowych.
              </p>
              <Button onClick={handleGenerateImage} disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generowanie...
                  </>
                ) : (
                  'Wygeneruj obraz'
                )}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-black border-border aspect-square flex items-center justify-center">
            <CardContent className="p-0 w-full h-full">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Loader2 className="h-16 w-16 animate-spin text-primary" />
                  <p className="mt-4">Przetwarzanie...</p>
                </div>
              ) : imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={`Wygenerowany obraz ${drinkName}`}
                  width={500}
                  height={500}
                  className="object-cover w-full h-full rounded-md"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-center text-muted-foreground p-8">
                  <p>Twój wygenerowany obraz pojawi się tutaj.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

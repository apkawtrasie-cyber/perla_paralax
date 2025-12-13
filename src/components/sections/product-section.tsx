import { productInfo } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProductSection() {
  return (
    <section id="product" className="py-20 sm:py-28 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl font-bold text-primary">
            {productInfo.title}
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Tradycja i nowoczesność w każdej puszce.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Card className="border-2 border-border bg-transparent">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Nasza Historia</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{productInfo.story}</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-border bg-transparent">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">Przegląd Produktów</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{productInfo.overview}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

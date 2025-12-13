import { productInfo } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProductSection() {
  return (
    <section id="product" className="relative py-20 sm:py-28 overflow-hidden min-h-[100svh]">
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
          src="https://firebasestorage.googleapis.com/v0/b/studio-6100845180-60ae5.firebasestorage.app/o/film_browar-ezgif.com-gif-maker.webm?alt=media&token=14ee3476-759b-42ac-a817-ce026e766d71"
          type="video/webm"
        />
      </video>
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl font-bold text-primary">
            {productInfo.title}
          </h2>
          <p className="text-lg text-gray-200 mt-4 max-w-2xl mx-auto">
            Tradycja i nowoczesność w każdej puszce.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <Card className="border-2 border-border bg-black/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-white">Nasza Historia</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-200">{productInfo.story}</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-border bg-black/20 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-white">Przegląd Produktów</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-200">{productInfo.overview}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

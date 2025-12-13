import { contactInfo } from '@/lib/data';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-black min-h-[100svh]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-5xl font-bold text-primary">
            Skontaktuj się z Nami
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
            Chętnie odpowiemy na Twoje pytania.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <MapPin className="h-10 w-10 text-primary mb-4" />
            <h3 className="font-bold text-lg">Adres</h3>
            <p className="text-muted-foreground mt-2">{contactInfo.address}</p>
          </div>
          <div className="flex flex-col items-center">
            <Phone className="h-10 w-10 text-primary mb-4" />
            <h3 className="font-bold text-lg">Telefon</h3>
            <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="text-muted-foreground mt-2 hover:text-primary transition-colors">{contactInfo.phone}</a>
          </div>
          <div className="flex flex-col items-center">
            <Mail className="h-10 w-10 text-primary mb-4" />
            <h3 className="font-bold text-lg">Email</h3>
            <a href={`mailto:${contactInfo.email}`} className="text-muted-foreground mt-2 hover:text-primary transition-colors">{contactInfo.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

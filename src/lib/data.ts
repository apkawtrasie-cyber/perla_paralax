import { PlaceHolderImages } from '@/lib/placeholder-images';

export const productInfo = {
  title: 'O Perle',
  story: 'Perła S.A. to jeden z wiodących polskich browarów z siedzibą w Lublinie, działający od 1846 roku. Spółka specjalizuje się w produkcji i dystrybucji piw marki Perła, będąc częścią międzynarodowej grupy Asahi.',
  overview: 'Nasze piwa to wynik połączenia tradycyjnych receptur z nowoczesną technologią. Każda puszka Perły to gwarancja najwyższej jakości i niezapomnianego smaku, który doceniają pokolenia Polaków. Odkryj bogactwo smaków w naszej ofercie.'
};

export const ingredients = [
  { name: 'Woda', description: 'Krystalicznie czysta woda z ujęć głębinowych.' },
  { name: 'Słód Jęczmienny', description: 'Starannie wyselekcjonowany, nadaje piwu charakterystyczny smak.' },
  { name: 'Chmiel', description: 'Polskie odmiany chmielu dla wyrazistej goryczki i aromatu.' },
  { name: 'Drożdże', description: 'Unikalny szczep drożdży piwowarskich.' },
  { name: 'Miód', description: 'Naturalny miód wielokwiatowy w Perle Miodowej.' },
];

export const nutritionFacts = {
  servingSize: '1 puszka (500ml)',
  calories: 210,
  facts: [
    { nutrient: 'Tłuszcz', amount: '0g', dailyValue: '0%' },
    { nutrient: 'Sód', amount: '20mg', dailyValue: '1%' },
    { nutrient: 'Węglowodany', amount: '16g', dailyValue: '6%' },
    { nutrient: 'Cukry', amount: '1g', dailyValue: '' },
    { nutrient: 'Białko', amount: '2g', dailyValue: '' },
  ],
  note: 'Wartości mogą się różnić w zależności od wariantu. Podane wartości dla Perła Chmielowa.'
};

const avatar1 = PlaceHolderImages.find(img => img.id === 'avatar-1');
const avatar2 = PlaceHolderImages.find(img => img.id === 'avatar-2');
const avatar3 = PlaceHolderImages.find(img => img.id === 'avatar-3');


export const reviews = [
  {
    name: 'Jan Kowalski',
    avatar: avatar1?.imageUrl,
    avatarHint: avatar1?.imageHint,
    rating: 5,
    comment: 'Perła Chmielowa to klasyka w najlepszym wydaniu. Zawsze orzeźwiająca i pełna smaku. Idealna na każdą okazję!',
  },
  {
    name: 'Anna Nowak',
    avatar: avatar2?.imageUrl,
    avatarHint: avatar2?.imageHint,
    rating: 5,
    comment: 'Uwielbiam Perłę Miodową! Jest idealnie zbalansowana, nie za słodka. Doskonały wybór na letnie wieczory.',
  },
  {
    name: 'Piotr Wiśniewski',
    avatar: avatar3?.imageUrl,
    avatarHint: avatar3?.imageHint,
    rating: 4,
    comment: 'Dobre, solidne polskie piwo. Chmielowa jest moim faworytem. Czasami mogłaby być trochę bardziej wyrazista w smaku.',
  },
];

export const faqs = [
  {
    question: 'Gdzie mogę kupić piwo Perła?',
    answer: 'Nasze piwa są dostępne w większości sklepów spożywczych, supermarketów oraz w specjalistycznych sklepach z alkoholem na terenie całej Polski.'
  },
  {
    question: 'Czy Perła jest piwem pasteryzowanym?',
    answer: 'Tak, większość naszych piw jest pasteryzowana w celu zapewnienia trwałości i stałej, wysokiej jakości produktu.'
  },
  {
    question: 'Jakie jest stężenie alkoholu w piwach Perła?',
    answer: 'Stężenie alkoholu różni się w zależności od wariantu. Perła Chmielowa zawiera 6% alkoholu, a Perła Miodowa 5.6%. Dokładne informacje znajdują się na etykiecie każdej puszki.'
  },
  {
    question: 'Czy organizujecie zwiedzanie browaru?',
    answer: 'Tak, organizujemy wycieczki po naszym historycznym browarze w Lublinie. Więcej informacji i rezerwacje dostępne są w sekcji Kontakt na naszej stronie.'
  }
];

export const contactInfo = {
  address: 'Perła - Browary Lubelskie S.A., ul. Bernardyńska 15, 20-950 Lublin',
  phone: '+48 81 749 92 00',
  email: 'sekretariat@perla.pl'
};

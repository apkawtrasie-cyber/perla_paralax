export interface DrinkVariant {
  name: string;
  subtitle: string;
  description: string;
  videoSrc: string;
  frameCount: number;
}

export const drinkVariants: DrinkVariant[] = [
  {
    name: 'Perła',
    subtitle: 'Chmielowa',
    description: 'Perła Chmielowa - Klasyczne polskie piwo jasne o wyrazistym, chmielowym charakterze. Warzone z najlepszych składników, oferuje idealną równowagę między słodyczą słodu a goryczką chmielu. Świeży, orzeźwiający smak z nutami kwiatowymi i ziołowymi, który doskonale gasi pragnienie.',
    videoSrc: '/videos/perla-chmielowa.webm',
    frameCount: 240,
  },
  {
    name: 'Perła',
    subtitle: 'Miodowa',
    description: 'Perła Miodowa - Wyjątkowe polskie piwo jasne wzbogacone naturalnym miodem. Łagodny, słodkawy smak z delikatną nutą miodową i subtelną goryczką chmielową. Złocisty kolor i aksamitna tekstura tworzą harmonijne połączenie tradycji pszczelarskiej z mistrzostwem piwowarskim.',
    videoSrc: '/videos/perla-miodowa.webm',
    frameCount: 240,
  }
];

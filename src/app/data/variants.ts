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
    videoSrc: 'https://firebasestorage.googleapis.com/v0/b/projekt-1-azc45a.appspot.com/o/puszka%20zielona%20%20z%20szyszkami%20i%20piwem.webm?alt=media&token=7ab8fb35-6ffd-48c7-8a38-d6b22aba956f',
    frameCount: 240,
  },
  {
    name: 'Perła',
    subtitle: 'Miodowa',
    description: 'Perła Miodowa - Wyjątkowe polskie piwo jasne wzbogacone naturalnym miodem. Łagodny, słodkawy smak z delikatną nutą miodową i subtelną goryczką chmielową. Złocisty kolor i aksamitna tekstura tworzą harmonijne połączenie tradycji pszczelarskiej z mistrzostwem piwowarskim.',
    videoSrc: 'https://firebasestorage.googleapis.com/v0/b/auditpal-worki.firebasestorage.app/o/puszka%20z%20piwem%20i%20szyszkami.webm?alt=media&token=253eebb1-19af-4427-955a-f62fc1a0e980',
    frameCount: 240,
  }
];

import { gallery } from "../navList";

export const cs = {
  navigation: {
    about: 'O nás',
    services: 'Služby',
    gallery: 'Galerie',
    reviews: 'Recenze',
    contacts: 'Kontakt',
  },
  services: {
  headingFirst: 'Naše',
  headingSecond: 'služby',
  titles: {
    1: 'Modeláž nehtů gel lakem',
    2: 'Zpevnění nehtů',
    3: 'Prodloužení nehtů',
    4: 'Pedikúra',
    5: 'SPA péče o ruce a nohy',
    6: 'Péče o problematické nehty a chodidla',
  } as Partial<Record<number, string>>,
  description: {
   1: 'Hygienická přístrojová manikúra, aplikace gel laku a nail art.',
   2: 'Hygienická přístrojová manikúra, zpevnění přírodních nehtů gelem, aplikace gel laku a nail art.',
   3: 'Hygienická přístrojová manikúra, prodloužení nehtů gelem, aplikace gel laku a nail art.',
   4: 'Přístrojová pedikúra, aplikace gel laku a nail art.',
   5: 'Peeling, vyživující masky a parafínové zábaly na ruce a nohy.',
   6: 'Ošetření problematických nehtů, kuřích ok, zrohovatělé kůže a prasklin na patách.',
} as Partial<Record<number, string>>,
  },
  gallerys:{
headingFirst: 'Ukázky',
  headingSecond: 'prací',
  }
}
// Svi podaci o salonu su ovdje. Tekst, broj, radno vrijeme i nijanse mijenjaju se samo u ovom fajlu.

export const salon = {
  naziv: 'The Room Concept',
  telefon: '+38267880050',
  telefonPrikaz: '067 880 050',
  adresa: 'Arsenija Boljevića 2/5',
  kraj: 'Central Point, Podgorica',
  mapa: 'https://maps.app.goo.gl/MvbYZDZF9ZRPJpY49',
  // Radno vrijeme sa Google Mapsa: ponedjeljak do subote 9-20h, nedjeljom zatvoreno.
  otvara: 9,
  zatvara: 20,
};

export const ljudi = [
  {
    id: 'andrea', ime: 'Andrea Marković', kod: 'kod Andree', kratko: 'Andrea',
    instagram: 'andrea_hairstyling', slika: '/slike/andrea.jpg',
    opis: 'Andrea Marković u salonu, sa laptopom u ruci',
  },
  {
    id: 'beni', ime: 'Beni Vučić', kod: 'kod Benija', kratko: 'Beni',
    instagram: 'studio_beni_', slika: '/slike/beni.jpg',
    opis: 'Beni Vučić pokazuje završen balayage',
  },
] as const;

export type Usluga = { id: string; naziv: string; poruka: string; boja: boolean };

// Usluge koje salon pominje u svojim objavama. Cijene nisu javno objavljene, pa ih ovdje nema.
export const usluge: Usluga[] = [
  { id: 'balayage', naziv: 'Balayage', poruka: 'balayage', boja: true },
  { id: 'farbanje', naziv: 'Farbanje', poruka: 'farbanje', boja: true },
  { id: 'feniranje', naziv: 'Feniranje', poruka: 'feniranje', boja: false },
  { id: 'sisanje', naziv: 'Šišanje', poruka: 'šišanje', boja: false },
  { id: 'njega', naziv: 'Njega kose', poruka: 'njegu kose', boja: false },
  { id: 'svecana', naziv: 'Svečana frizura', poruka: 'svečanu frizuru', boja: false },
];

export const duzine = [
  { id: 'kratka', naziv: 'Do ramena', poruka: 'Kosa mi je do ramena.' },
  { id: 'srednja', naziv: 'Ispod ramena', poruka: 'Kosa mi je malo ispod ramena.' },
  { id: 'duga', naziv: 'Do pola leđa i duža', poruka: 'Kosa mi je duga, do pola leđa.' },
];

export type Nijansa = {
  id: string; naziv: string; opis: string; pramen: string;
  slika: string; snimak?: string; prije?: string; alt: string; objava: string;
};

// Imena nijansi prate oznake iz objava salona: 🍦 🍯 🌰 🍪 🍫 🥕
export const nijanse: Nijansa[] = [
  { id: 'vanila', naziv: 'Vanila', opis: 'Svijetla plava, a korijen ostaje mekan i tamniji.', pramen: '/slike/pramen-vanila.jpg', slika: '/slike/vanila.jpg', snimak: '/snimci/vanila.mp4', alt: 'Duga plava kosa u pokretu, snimljena s leđa', objava: 'https://www.instagram.com/p/DaAzVukMMZf/' },
  { id: 'med', naziv: 'Med', opis: 'Topli bež pramenovi na smeđoj osnovi.', pramen: '/slike/pramen-med.jpg', slika: '/slike/med.jpg', snimak: '/snimci/med.mp4', alt: 'Dugi talasi sa medenim balayageom', objava: 'https://www.instagram.com/p/DaQShEks3UR/' },
  { id: 'kesten', naziv: 'Kesten', opis: 'Srednje smeđa, svjetlija od pola dužine.', pramen: '/slike/pramen-kesten.jpg', slika: '/slike/kesten.jpg', alt: 'Duga kestenjasta kosa sa svjetlijim krajevima', objava: 'https://www.instagram.com/p/DdrCQ9LjLmY/' },
  { id: 'keks', naziv: 'Keks', opis: 'Tamnosmeđa sa tankim karamel pramenovima.', pramen: '/slike/pramen-keks.jpg', slika: '/slike/keks.jpg', alt: 'Tamnosmeđa isfenirana kosa sa karamel krajevima', objava: 'https://www.instagram.com/p/DaAjmYqs5zQ/' },
  { id: 'cokolada', naziv: 'Čokolada', opis: 'Tamna i sjajna, prelaz se vidi tek na svjetlu.', pramen: '/slike/pramen-cokolada.jpg', slika: '/slike/cokolada.jpg', snimak: '/snimci/cokolada.mp4', alt: 'Tamna čokoladna kosa u pokretu', objava: 'https://www.instagram.com/p/DdEYK6rMv1W/' },
  { id: 'bakar', naziv: 'Bakar', opis: 'Topla crvenkasta. Prije ovoga kosa je bila plava.', pramen: '/slike/pramen-bakar.jpg', slika: '/slike/bakar.jpg', prije: '/slike/bakar-prije.jpg', alt: 'Bob frizura bakarne boje', objava: 'https://www.instagram.com/p/Dc0g6j3jMAf/' },
];

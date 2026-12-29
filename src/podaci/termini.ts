import { salon } from './salon';

const DANI = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
const DAN_POD = ['u nedjelju', 'u ponedjeljak', 'u utorak', 'u srijedu', 'u četvrtak', 'u petak', 'u subotu'];
const MJESECI = ['januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'];
const MJESECI_G = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];

// Vrijeme u Podgorici, bez obzira na to odakle neko otvori sajt.
export function sadaUPodgorici(d = new Date()) {
  const dio = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Podgorica', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(d);
  const v = (t: string) => Number(dio.find((x) => x.type === t)!.value);
  return { g: v('year'), m: v('month') - 1, d: v('day'), sat: v('hour') };
}

export type Dan = { kljuc: string; broj: number; mjesec: string; danas: boolean; prosao: boolean; puni: string; poruka: string };

// Sedmice od ponedjeljka do subote: tekuća i sljedeće dvije.
export function sedmice(sad = sadaUPodgorici()): Dan[][] {
  const danas = new Date(Date.UTC(sad.g, sad.m, sad.d));
  const pomak = (danas.getUTCDay() + 6) % 7;
  const pocetak = new Date(danas);
  // Nedjeljom, ili kad je subota pri kraju, prva sedmica je sljedeća.
  const preskoci = pomak === 6 || (pomak === 5 && sad.sat >= salon.zatvara - 1) ? 7 : 0;
  pocetak.setUTCDate(danas.getUTCDate() - pomak + preskoci);
  return [0, 1, 2].map((s) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const x = new Date(pocetak);
      x.setUTCDate(pocetak.getUTCDate() + s * 7 + i);
      const jeDanas = +x === +danas;
      return {
        kljuc: x.toISOString().slice(0, 10),
        broj: x.getUTCDate(),
        mjesec: MJESECI[x.getUTCMonth()],
        danas: jeDanas,
        prosao: x < danas || (jeDanas && sad.sat >= salon.zatvara - 1),
        puni: `${DANI[x.getUTCDay()]}, ${x.getUTCDate()}. ${MJESECI[x.getUTCMonth()]}`,
        poruka: `${DAN_POD[x.getUTCDay()]}, ${x.getUTCDate()}. ${MJESECI_G[x.getUTCMonth()]}`,
      };
    }),
  );
}

export function sati(danas: boolean, sad = sadaUPodgorici()) {
  return Array.from({ length: salon.zatvara - salon.otvara }, (_, i) => salon.otvara + i)
    .map((h) => ({ h, prosao: danas && h <= sad.sat }));
}

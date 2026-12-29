import Logo from './Logo';
import { ljudi, salon } from '../podaci/salon';

export default function Podnozje() {
  return (
    <footer className="podnozje">
      <a className="podnozje-logo" href="#vrh" aria-label="The Room Concept, nazad na vrh"><Logo /></a>
      <div className="podnozje-red">
        <p>{salon.adresa}, {salon.kraj}</p>
        <p><a href={`tel:${salon.telefon}`}>{salon.telefonPrikaz}</a></p>
        <p>{ljudi.map((l) => <a key={l.id} href={`https://www.instagram.com/${l.instagram}/`} target="_blank" rel="noopener">@{l.instagram}</a>)}</p>
      </div>
      {/* Obrisati kad salon prihvati sajt, zajedno sa "noindex" redom u index.html */}
      <p className="prijedlog">Ovo je prijedlog sajta, još nije zvaničan sajt salona. Izradio <a href="https://webera.website" target="_blank" rel="noopener">WebEra</a>.</p>
    </footer>
  );
}

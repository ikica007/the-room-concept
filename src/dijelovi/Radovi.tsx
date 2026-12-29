import { radovi } from '../podaci/radovi';
import { ljudi } from '../podaci/salon';
import Snimak from './Snimak';

export default function Radovi() {
  return (
    <section className="radovi" id="radovi" aria-labelledby="radovi-naslov">
      <div className="radovi-uvod">
        <h2 id="radovi-naslov">Zadnje iz salona</h2>
        <p>
          Sve slike su sa naših profila:{' '}
          {ljudi.map((l, i) => (
            <span key={l.id}>{i > 0 && ' i '}<a href={`https://www.instagram.com/${l.instagram}/`} target="_blank" rel="noopener">@{l.instagram}</a></span>
          ))}.
        </p>
      </div>
      <div className="mreza">
        {radovi.map((r) => (
          <a key={r.id} href={`https://www.instagram.com/p/${r.id}/`} target="_blank" rel="noopener" aria-label={`${r.alt}. Otvori objavu na Instagramu`}>
            {r.snimak ? <Snimak src={r.snimak} slika={r.slika} alt={r.alt} /> : <img src={r.slika} alt="" loading="lazy" />}
          </a>
        ))}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { nijanse } from '../podaci/salon';
import Snimak from './Snimak';

export default function TonKarta({ izaberi }: { izaberi: (id: string) => void }) {
  const [otvorena, setOtvorena] = useState('med');
  return (
    <section className="nijanse" id="nijanse" aria-labelledby="nijanse-naslov">
      <div className="nijanse-uvod">
        <h2 id="nijanse-naslov">Koju nijansu želiš?</h2>
        <p>Šest nijansi, sve urađene u salonu. Otvori onu koja ti se sviđa i ponesi je u termin, da Andrea i Beni odmah znaju šta tražiš.</p>
      </div>
      <div className="karta">
        {nijanse.map((n) => {
          const jeste = n.id === otvorena;
          return (
            <article key={n.id} className={jeste ? 'pramen otvoren' : 'pramen'}>
              <button type="button" className="pramen-dugme" aria-expanded={jeste} aria-controls={`nijansa-${n.id}`}
                onClick={() => setOtvorena(n.id)} style={{ backgroundImage: `url(${n.pramen})` }}>
                <span>{n.naziv}</span>
              </button>
              <div className="pramen-sadrzaj" id={`nijansa-${n.id}`} hidden={!jeste}>
                <div className="pramen-kadar">
                  {jeste && (n.snimak
                    ? <Snimak src={n.snimak} slika={n.slika} alt={n.alt} />
                    : <img src={n.slika} alt={n.alt} />)}
                  {jeste && n.prije && (
                    <figure className="prije"><img src={n.prije} alt="Ista kosa prije farbanja, plava" /><figcaption>Prije</figcaption></figure>
                  )}
                </div>
                <div className="pramen-opis">
                  <h3>{n.naziv}</h3>
                  <p>{n.opis}</p>
                  <button type="button" className="dugme svijetlo" onClick={() => izaberi(n.id)}>Zakaži ovu nijansu</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

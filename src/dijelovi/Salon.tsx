import { ljudi, salon } from '../podaci/salon';
import Snimak from './Snimak';

export default function Salon() {
  return (
    <section className="salon" id="salon" aria-labelledby="salon-naslov">
      <div className="salon-prostor">
        <Snimak src="/snimci/pranje.mp4" slika="/slike/pranje.jpg" alt="Pet mušterija u redu na pranju kose" />
        <Snimak src="/snimci/tim.mp4" slika="/slike/tim.jpg" alt="Tim fenira i pere kosu u salonu" />
        <Snimak src="/snimci/lampa.mp4" slika="/slike/lampa.jpg" alt="Pranje i masaža glave pod crvenom lampom" />
        <img src="/slike/prozor.jpg" alt="Natpis The Room na staklu, ispred njega mušterija sa folijama čita časopis" loading="lazy" />
      </div>

      <div className="salon-podaci">
        <div>
          <h2 id="salon-naslov">Beton, orah i pet stolica za pranje u redu.</h2>
          <p className="salon-opis">Dok boja radi, tu su kafa i naš časopis.</p>
        </div>
        <dl>
          <div><dt>Gdje smo</dt><dd>{salon.adresa}<br />{salon.kraj}<br /><a href={salon.mapa} target="_blank" rel="noopener">Otvori na mapi</a></dd></div>
          <div><dt>Radno vrijeme</dt><dd>Ponedjeljak do subote, 9 do 20h<br />Nedjeljom ne radimo</dd></div>
          <div><dt>Telefon, WhatsApp i Viber</dt><dd><a href={`tel:${salon.telefon}`}>{salon.telefonPrikaz}</a></dd></div>
        </dl>
      </div>

      <div className="ljudi">
        {ljudi.map((l) => (
          <figure key={l.id}>
            <img src={l.slika} alt={l.opis} loading="lazy" />
            <figcaption>
              <strong>{l.ime}</strong>
              <a href={`https://www.instagram.com/${l.instagram}/`} target="_blank" rel="noopener">@{l.instagram}</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

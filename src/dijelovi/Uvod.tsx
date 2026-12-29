import { salon } from '../podaci/salon';

export default function Uvod() {
  return (
    <section className="uvod" id="vrh">
      <div className="uvod-slika">
        <img src="/slike/hero.jpg" width={1448} height={1931} fetchPriority="high"
          alt="Pet mušterija sa folijama u kosi sjede u redu i čitaju časopis The Room" />
      </div>
      <div className="uvod-tekst">
        <h1>Zaboravi na dugo zakazivanje unaprijed.</h1>
        <p>Andrea, Beni i tim iz Central Pointa. Izaberi dan i vrijeme, a mi ti potvrdimo termin porukom.</p>
        <div className="uvod-akcije">
          <a className="dugme" href="#zakazi">Zakaži termin</a>
          <a className="veza" href={`tel:${salon.telefon}`}>{salon.telefonPrikaz}</a>
        </div>
      </div>
    </section>
  );
}

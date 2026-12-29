import { forwardRef, useMemo, useState, type ReactNode } from 'react';
import { duzine, ljudi, nijanse, salon, usluge } from '../podaci/salon';
import { sati, sedmice } from '../podaci/termini';

type Props = { nijansa: string | null; setNijansa: (n: string | null) => void };

function Izbor({ ime, vrijednost, izabrano, promijeni, children, onemoguceno }: {
  ime: string; vrijednost: string; izabrano: boolean; promijeni: (v: string) => void; children: ReactNode; onemoguceno?: boolean;
}) {
  return (
    <label className="izbor">
      <input type="radio" name={ime} value={vrijednost} checked={izabrano} disabled={onemoguceno} onChange={() => promijeni(vrijednost)} />
      <span>{children}</span>
    </label>
  );
}

const Zakazivanje = forwardRef<HTMLElement, Props>(function Zakazivanje({ nijansa, setNijansa }, ref) {
  const [usluga, setUsluga] = useState<string | null>(null);
  const [duzina, setDuzina] = useState<string | null>(null);
  const [osoba, setOsoba] = useState('svejedno');
  const [dan, setDan] = useState<string | null>(null);
  const [sat, setSat] = useState<number | null>(null);
  const [ime, setIme] = useState('');
  const [obavijest, setObavijest] = useState('');

  const kalendar = useMemo(() => sedmice(), []);
  const izabranDan = kalendar.flat().find((d) => d.kljuc === dan) ?? null;
  // Kad neko dođe iz ton karte sa nijansom, radi se o balayageu dok ne izabere drugo.
  const u = usluge.find((x) => x.id === (usluga ?? (nijansa ? 'balayage' : null))) ?? null;
  const n = u?.boja ? nijanse.find((x) => x.id === nijansa) ?? null : null;
  const l = u?.boja ? duzine.find((x) => x.id === duzina) ?? null : null;
  const o = ljudi.find((x) => x.id === osoba) ?? null;

  const izaberiDan = (k: string) => {
    setDan(k);
    const novi = kalendar.flat().find((d) => d.kljuc === k);
    if (novi?.danas && sat !== null && sati(true).find((s) => s.h === sat)?.prosao) setSat(null);
  };

  const fali = [!u && 'uslugu', !izabranDan && 'dan', sat === null && 'vrijeme', !ime.trim() && 'ime'].filter(Boolean) as string[];
  const spremno = fali.length === 0;

  const poruka = [
    `Zdravo, ja sam ${ime.trim()}.`,
    `Želim da zakažem ${u?.poruka ?? ''}${n ? `, nijansa ${n.naziv.toLowerCase()}` : ''}${o ? ` ${o.kod}` : ''}, ${izabranDan?.poruka ?? ''} u ${sat ?? ''}h.`,
    l?.poruka,
    n ? `Ovako nešto: ${n.objava}` : null,
    'Da li je taj termin slobodan?',
  ].filter(Boolean).join('\n');

  const provjeri = () => {
    if (spremno) return true;
    const spisak = fali.length > 1 ? `${fali.slice(0, -1).join(', ')} i ${fali[fali.length - 1]}` : fali[0];
    setObavijest(`Još izaberi: ${spisak}.`);
    document.getElementById(`polje-${fali[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  };

  const whatsapp = () => {
    if (!provjeri()) return;
    window.open(`https://wa.me/${salon.telefon.slice(1)}?text=${encodeURIComponent(poruka)}`, '_blank', 'noopener');
    setObavijest('Poruka je otvorena u WhatsAppu. Klikni „pošalji“ i sačekaj da ti salon potvrdi termin.');
  };

  const viber = async () => {
    if (!provjeri()) return;
    let kopirano = false;
    try { await navigator.clipboard.writeText(poruka); kopirano = true; } catch { /* pregledač ne dozvoljava kopiranje */ }
    window.location.href = `viber://chat?number=${encodeURIComponent(salon.telefon)}&draft=${encodeURIComponent(poruka)}`;
    setObavijest(kopirano
      ? 'Poruka je kopirana. Ako u Viberu polje ostane prazno, zalijepi je i pošalji.'
      : 'Otvara se Viber. Ako polje ostane prazno, prepiši poruku odavde.');
  };

  return (
    <section className="zakazi" id="zakazi" ref={ref} tabIndex={-1} aria-labelledby="zakazi-naslov">
      <div className="zakazi-izbor">
        <h2 id="zakazi-naslov">Zakaži termin</h2>

        <fieldset id="polje-uslugu">
          <legend>Šta radimo?</legend>
          <div className="usluge">
            {usluge.map((x) => (
              <Izbor key={x.id} ime="usluga" vrijednost={x.id} izabrano={u?.id === x.id} promijeni={setUsluga}>{x.naziv}</Izbor>
            ))}
          </div>
        </fieldset>

        {u?.boja && (
          <>
            <fieldset>
              <legend>Koja nijansa? <small>Možeš i da se dogovoriš u salonu.</small></legend>
              <div className="uzorci">
                {nijanse.map((x) => (
                  <label key={x.id} className="uzorak">
                    <input type="radio" name="nijansa" checked={nijansa === x.id} onChange={() => setNijansa(x.id)}
                      onClick={() => { if (nijansa === x.id) { setUsluga(u.id); setNijansa(null); } }} />
                    <span style={{ backgroundImage: `url(${x.pramen})` }} />
                    <b>{x.naziv}</b>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Kolika ti je kosa sad?</legend>
              <div className="red">
                {duzine.map((x) => (
                  <Izbor key={x.id} ime="duzina" vrijednost={x.id} izabrano={duzina === x.id} promijeni={setDuzina}>{x.naziv}</Izbor>
                ))}
              </div>
            </fieldset>
          </>
        )}

        <fieldset>
          <legend>Kod koga?</legend>
          <div className="red">
            <Izbor ime="osoba" vrijednost="svejedno" izabrano={osoba === 'svejedno'} promijeni={setOsoba}>Ko je prvi slobodan</Izbor>
            {ljudi.map((x) => (
              <Izbor key={x.id} ime="osoba" vrijednost={x.id} izabrano={osoba === x.id} promijeni={setOsoba}>{x.kratko}</Izbor>
            ))}
          </div>
        </fieldset>

        <fieldset id="polje-dan">
          <legend>Koji dan? <small>Nedjeljom ne radimo.</small></legend>
          <div className="kalendar">
            {['pon', 'uto', 'sri', 'čet', 'pet', 'sub'].map((d) => <span key={d} className="kal-dan" aria-hidden="true">{d}</span>)}
            {kalendar.flat().map((d, i, svi) => (
              <label key={d.kljuc} className="kal">
                <input type="radio" name="dan" value={d.kljuc} checked={dan === d.kljuc} disabled={d.prosao}
                  onChange={() => izaberiDan(d.kljuc)} aria-label={d.puni} />
                <span>
                  {d.broj}
                  {(i === 0 || svi[i - 1].mjesec !== d.mjesec) && <i>{d.mjesec.slice(0, 3)}</i>}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset id="polje-vrijeme">
          <legend>U koje vrijeme? <small>Otvori foliju sa svojim satom.</small></legend>
          <div className="folije">
            {sati(!!izabranDan?.danas).map((s, i) => (
              <label key={s.h} className="folija" style={{ '--i': i } as React.CSSProperties}>
                <input type="radio" name="sat" value={s.h} checked={sat === s.h} disabled={s.prosao}
                  onChange={() => setSat(s.h)} aria-label={`${s.h} časova`} />
                <span className="folija-kosa" style={{ backgroundImage: `url(${(n ?? nijanse[1]).pramen})` }}><b>{s.h}h</b></span>
                <span className="folija-list"><b>{s.h}</b></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="papir-okvir">
        <div className="papir" id="polje-ime">
          <p>
            Zdravo, ja sam{' '}
            <input type="text" value={ime} onChange={(e) => setIme(e.target.value)} placeholder="tvoje ime" aria-label="Tvoje ime"
              autoComplete="given-name" maxLength={40} style={{ width: `${Math.max(ime.length, 9) + 0.5}ch` }} />.
          </p>
          <p>
            Želim da zakažem <mark data-prazno={!u}>{u?.poruka ?? 'uslugu'}</mark>
            {n && <>, nijansa <mark>{n.naziv.toLowerCase()}</mark></>}
            {o && <> <mark>{o.kod}</mark></>}
            , <mark data-prazno={!izabranDan}>{izabranDan?.poruka ?? 'dan'}</mark>
            {' '}u <mark data-prazno={sat === null}>{sat === null ? 'vrijeme' : `${sat}h`}</mark>.
          </p>
          {l && <p>{l.poruka}</p>}
          <p>Da li je taj termin slobodan?</p>
        </div>
        <div className="posalji">
          <button type="button" className="dugme" onClick={whatsapp}>Pošalji na WhatsApp</button>
          <button type="button" className="dugme obris" onClick={viber}>Pošalji na Viber</button>
        </div>
        <p className="obavijest" role="status">{obavijest}</p>
        <p className="pravilo">Termin važi kad ti ga salon potvrdi porukom. Ako kasniš više od 10 minuta, termin se otkazuje.</p>
      </div>
    </section>
  );
});

export default Zakazivanje;

import { useCallback, useRef, useState } from 'react';
import Zaglavlje from './dijelovi/Zaglavlje';
import Uvod from './dijelovi/Uvod';
import TonKarta from './dijelovi/TonKarta';
import Zakazivanje from './dijelovi/Zakazivanje';
import Radovi from './dijelovi/Radovi';
import Salon from './dijelovi/Salon';
import Podnozje from './dijelovi/Podnozje';

export default function App() {
  const [nijansa, setNijansa] = useState<string | null>(null);
  const zakazi = useRef<HTMLElement>(null);

  const idiNaZakazivanje = useCallback((id?: string) => {
    if (id) setNijansa(id);
    const mirno = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    zakazi.current?.scrollIntoView({ behavior: mirno ? 'auto' : 'smooth', block: 'start' });
    zakazi.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <a className="preskoci" href="#zakazi">Preskoči na zakazivanje</a>
      <Zaglavlje />
      <main>
        <Uvod />
        <TonKarta izaberi={idiNaZakazivanje} />
        <Zakazivanje ref={zakazi} nijansa={nijansa} setNijansa={setNijansa} />
        <Radovi />
        <Salon />
      </main>
      <Podnozje />
    </>
  );
}

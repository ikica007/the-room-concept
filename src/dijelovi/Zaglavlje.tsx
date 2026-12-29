import Logo from './Logo';

export default function Zaglavlje() {
  return (
    <header className="zaglavlje">
      <a href="#vrh" className="zaglavlje-logo" aria-label="The Room Concept, početak strane"><Logo /></a>
      <nav aria-label="Glavni meni">
        <a href="#nijanse">Nijanse</a>
        <a href="#radovi">Radovi</a>
        <a href="#salon">Salon</a>
        <a href="#zakazi" className="nav-zakazi">Zakaži</a>
      </nav>
    </header>
  );
}

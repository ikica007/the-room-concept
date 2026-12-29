import { useEffect, useRef } from 'react';

// Nijemi snimak koji radi samo dok se vidi. Ako neko ne želi pokret na ekranu, ostaje slika.
export default function Snimak({ src, slika, alt, className }: { src: string; slika: string; alt: string; className?: string }) {
  const el = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = el.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = new IntersectionObserver(([z]) => {
      if (z.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    o.observe(v);
    return () => o.disconnect();
  }, [src]);
  return <video ref={el} className={className} src={src} poster={slika} muted loop playsInline preload="none" aria-label={alt} />;
}

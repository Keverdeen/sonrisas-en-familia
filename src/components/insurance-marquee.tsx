import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const insuranceLogos = [
  { name: 'Maryland Medicaid Program', file: 'maryland-medicaid', width: 871, height: 217 },
  { name: 'Aetna', file: 'aetna', width: 897, height: 173 },
  { name: 'CareFirst BlueCross BlueShield', file: 'carefirst', width: 1001, height: 252 },
  { name: 'Cigna Healthcare', file: 'cigna', width: 1034, height: 536 },
  { name: 'Delta Dental', file: 'delta-dental', width: 636, height: 78 },
  { name: 'MetLife', file: 'metlife', width: 621, height: 142 },
  { name: 'UnitedHealthcare', file: 'unitedhealthcare', width: 505, height: 156 },
  { name: 'United Concordia Dental', file: 'united-concordia', width: 1280, height: 274 },
];

function LogoGroup({ duplicate = false }: { duplicate?: boolean }) {
  return <ul className="insurance-group" aria-hidden={duplicate ? true : undefined}>
    {insuranceLogos.map(logo => <li key={logo.file}>
      <img src={`/insurance/${logo.file}.png`} alt={duplicate ? '' : logo.name} width={logo.width} height={logo.height} loading="lazy" />
    </li>)}
  </ul>;
}

export function InsuranceMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(70);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPlaying(!preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const group = trackRef.current?.firstElementChild;
    if (!group) return;
    const measure = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0) setDuration(width / 28);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    return () => observer.disconnect();
  }, []);

  return <section className="insurance-marquee" aria-label="Seguros dentales" data-playing={playing}>
    <div className="insurance-viewport">
      <div ref={trackRef} className="insurance-track" style={{ animationDuration: `${duration}s` }}>
        <LogoGroup /><LogoGroup duplicate /><LogoGroup duplicate />
      </div>
    </div>
    <button type="button" className="insurance-control" aria-label={playing ? 'Pausar logos de seguros' : 'Reproducir logos de seguros'} onClick={() => setPlaying(!playing)}>
      {playing ? <Pause size={16} strokeWidth={1.5} aria-hidden="true" /> : <Play size={16} strokeWidth={1.5} aria-hidden="true" />}
    </button>
  </section>;
}
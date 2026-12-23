import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { insuranceLogoFiles } from '@/assets/images';

const insuranceLogos = [
  { name: 'Maryland Healthy Smiles Dental Program', id: 'maryland-healthy-smiles', src: insuranceLogoFiles.marylandHealthySmiles, width: 339, height: 132 },
  { name: 'Aetna', id: 'aetna', src: insuranceLogoFiles.aetna, width: 440, height: 85 },
  { name: 'CareFirst BlueCross BlueShield', id: 'carefirst', src: insuranceLogoFiles.carefirst, width: 440, height: 111 },
  { name: 'Cigna Healthcare', id: 'cigna', src: insuranceLogoFiles.cigna, width: 255, height: 132 },
  { name: 'Delta Dental', id: 'delta-dental', src: insuranceLogoFiles.deltaDental, width: 440, height: 54 },
  { name: 'MetLife', id: 'metlife', src: insuranceLogoFiles.metlife, width: 440, height: 101 },
  { name: 'UnitedHealthcare', id: 'unitedhealthcare', src: insuranceLogoFiles.unitedHealthcare, width: 427, height: 132 },
  { name: 'United Concordia Dental', id: 'united-concordia', src: insuranceLogoFiles.unitedConcordia, width: 440, height: 94 },
];

function LogoGroup({ duplicate = false }: { duplicate?: boolean }) {
  return <ul className="insurance-group" aria-hidden={duplicate ? true : undefined}>
    {insuranceLogos.map(logo => <li key={logo.id}>
      <img src={logo.src} alt={duplicate ? '' : logo.name} width={logo.width} height={logo.height} loading="lazy" decoding="async" />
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
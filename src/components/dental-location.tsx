import { MapPin } from 'lucide-react';
import { AccentStrokes, Card, Container, Heading, Tag } from '@/components/dental-design';
import { locationCollage } from '@/assets/images';

const landmarks = ['Target', 'Westfield Wheaton Mall', 'Giant'];

/** Section 6: the Kensington location. DOM order is the mobile order (blue card, collage, yellow card); the grid places the collage left on desktop. */
export function DentalLocationSection() {
  return <section className="place-section" aria-labelledby="ubicacion"><Container className="place-container">
    <Heading level={2} id="ubicacion" className="package-heading coverage-heading">
      <span className="package-heading-line">Una ubicación conveniente</span>
      <span className="package-highlight-wrap"><span className="package-highlight">en Kensington</span><AccentStrokes className="package-strokes" /></span>
    </Heading>
    <div className="place-grid">
      <Card tone="blue" className="place-card place-card-nearby">
        <MapPin className="place-icon" size={40} strokeWidth={1.75} aria-hidden="true" />
        <p className="place-text">Nuestro nuevo consultorio dental está ubicado cerca de Target, Westfield Wheaton Mall y Giant.</p>
        <div className="place-tags">{landmarks.map(name => <Tag key={name}>{name}</Tag>)}</div>
      </Card>
      <img className="place-collage" src={locationCollage.src} srcSet={locationCollage.srcSet} sizes="(min-width: 1200px) 548px, (min-width: 960px) 46vw, (min-width: 768px) 640px, calc(100vw - 40px)" alt="Collage de la ubicación del consultorio en Kensington, cerca de Westfield Wheaton, Giant y Target." width={locationCollage.width} height={locationCollage.height} loading="lazy" decoding="async" />
      <Card tone="yellow" className="place-card place-card-space">
        <p className="place-text">Diseñamos este espacio especialmente pensando en los niños, para que cada visita al dentista sea más cómoda y agradable tanto para ellos como para sus padres.</p>
      </Card>
    </div>
  </Container></section>;
}

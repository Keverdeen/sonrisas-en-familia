import { MapPin } from 'lucide-react';
import { AccentStrokes, Card, Container, Heading, Tag } from '@/components/dental-design';
import collage from '@/assets/kensington-location.webp.asset.json';

const landmarks = ['Target', 'Westfield Wheaton Mall', 'Giant'];

/** Section 6: the Kensington location. DOM order is the mobile order (blue card, collage, yellow card); the grid places the collage left on desktop. */
export function DentalLocationSection() {
  return <section className="place-section" aria-labelledby="place-heading"><Container className="place-container">
    <Heading level={2} id="place-heading" className="package-heading coverage-heading">
      <span className="package-heading-line">Una ubicación conveniente</span>
      <span className="package-highlight-wrap"><span className="package-highlight">en Kensington</span><AccentStrokes className="package-strokes" /></span>
    </Heading>
    <div className="place-grid">
      <Card tone="blue" className="place-card place-card-nearby">
        <MapPin className="place-icon" size={40} strokeWidth={1.8} aria-hidden="true" />
        <p className="place-text">Nuestro nuevo consultorio dental está ubicado cerca de Target, Westfield Wheaton Mall y Giant.</p>
        <div className="place-tags">{landmarks.map(name => <Tag key={name}>{name}</Tag>)}</div>
      </Card>
      <img className="place-collage" src={collage.url} alt="Collage de la ubicación del consultorio en Kensington, cerca de Westfield Wheaton, Giant y Target." width="1254" height="1254" loading="lazy" decoding="async" />
      <Card tone="yellow" className="place-card place-card-space">
        <p className="place-text">Diseñamos este espacio especialmente pensando en los niños, para que cada visita al dentista sea más cómoda y agradable tanto para ellos como para sus padres.</p>
      </Card>
    </div>
  </Container></section>;
}

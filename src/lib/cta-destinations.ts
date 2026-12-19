/**
 * One editable destination per call-to-action button.
 * Leave a value `undefined` until the clinic provides its real link: that button then shows a "pending" notice.
 * Each button is configured on its own; never point them all at one URL by default.
 */
export type CtaDestinations = {
  /** Header and mobile menu: “Agenda la cita” */
  header?: string | undefined;
  /** Hero: “Agenda la cita de tu hijo” */
  hero?: string | undefined;
  /** Yellow $150 card, circular arrow: “Agenda tu chequeo dental por $150” */
  offerCard?: string | undefined;
  /** $150 package section: “Agenda tu chequeo dental por $150” */
  packageSection?: string | undefined;
  /** Prevention section: “Agenda el chequeo dental de tu hijo” */
  prevention?: string | undefined;
  /** Benefits section: “Agenda una cita para tu hijo” */
  benefits?: string | undefined;
  /** Coverage section: “Verifica tu cobertura dental” */
  coverage?: string | undefined;
  /** Final section: “Agenda una cita hoy” */
  finalCta?: string | undefined;
};

export const ctaDestinations: CtaDestinations = {
  header: undefined,
  hero: undefined,
  offerCard: undefined,
  packageSection: undefined,
  prevention: undefined,
  benefits: undefined,
  coverage: undefined,
  finalCta: undefined,
};

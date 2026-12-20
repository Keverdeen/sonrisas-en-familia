# Sonrisas en Familia

Create a modern, conversion-focused pediatric dental landing page for KIDZ & Family Dental Center in Kensington, Maryland, USA.

The entire website must be in Spanish (US Spanish).

Use the attached screenshot as the primary design reference. Follow its layout, visual hierarchy, proportions, color distribution, and composition as closely as possible, while applying the updated color palette and design specifications below.

Do not redesign the composition or replace it with a generic dental website template.

For now, build only the header and hero section, including the two informational Bento cards below the main hero content. Additional sections will be created later.

# 1. Art direction

The visual style is Modern Minimalist Healthcare with subtle playful branding, editorial typography, and a Bento-inspired layout.

The website should feel:

- Clean, contemporary, and professionally designed.
- Warm, friendly, and welcoming to parents and children.
- Minimalistic but not overly corporate.
- Visually distinctive, with large typography, pastel colors, rounded cards, and generous whitespace.
- Balanced, with a clear visual hierarchy and consistent spacing.

Avoid:

- Generic healthcare website templates.
- Excessively childish design.
- Excessive illustrations and decorative elements.
- Gradients and textures.
- Drop shadows and glassmorphism.
- Saturated purple typography or backgrounds.
- Excessively bold typography.
- Unnecessary badges and icons.

# 2. Global design system

Create reusable global design tokens and components that will be used consistently throughout the entire landing page.

## Color palette

- Main background: #F8F7F5
- Primary text / Deep Warm Brown: #352D28
- Primary accent blue: #009ACB
- Primary accent hover: #007FA8
- Light pastel blue: #DCEBF7
- Pastel yellow: #FFF09A
- Light lavender: #EDE2F8
- White: #FFFFFF

Use solid, clean color fills without gradients or textures.

Deep warm brown (#352D28) is the main typography color. Apply it consistently to headings, paragraphs, navigation links, prices, location tags, and informational card content.

Blue is the primary brand accent and interactive color. Use it for primary buttons, selected icons, and subtle decorative elements.

Pastel blue, yellow, and lavender should be used for informational cards, tags, illustrations, and decorative backgrounds.

Do not use saturated purple anywhere in the UI, except where it appears in the original clinic logo or photography.

Do not modify the original logo colors.

## Typography

Use DM Sans throughout the entire website.

Desktop typography:

- H1: 68px, font-weight 600, line-height 1.08, letter-spacing -0.045em.
- H2: 48px, font-weight 600, line-height 1.12, letter-spacing -0.035em.
- H3: 28px, font-weight 600, line-height 1.2, letter-spacing -0.02em.
- Body text: 18px, font-weight 400, line-height 1.5.
- Small text: 14px, font-weight 400, line-height 1.4.
- Navigation: 16px, font-weight 500.
- Primary buttons: 18px, font-weight 500.
- Secondary text buttons: 16px, font-weight 500.
- Location tags: 16px, font-weight 500.
- Large price typography: 112px, font-weight 600, line-height 1, letter-spacing -0.05em.

Use responsive typography with clamp() where appropriate.

Avoid font weights of 700–900. The typography should feel clean, modern, and editorial rather than heavy or overly playful.

## Layout and spacing

- Maximum content width: 1440px.
- Desktop horizontal padding: 48px.
- Tablet horizontal padding: 32px.
- Mobile horizontal padding: 20px.
- Use an 8px spacing system.
- Standard card gap: 24px.
- Standard card padding: 32px.
- Standard card border radius: 28px.
- Main hero image border radius: 40px.
- Standard spacing between future sections: 100–120px on desktop and 64–80px on mobile.
- Standard spacing between section headings and content: 40–48px.

Keep the layout spacious, balanced, and aligned to a consistent grid.

Avoid unnecessary containers inside containers.

# 3. Global button system

Create two reusable button variants and use them consistently throughout the website.

## Primary button

Use this variant for all primary appointment booking CTAs.

- Background: #009ACB.
- Hover background: #007FA8.
- Text color: #FFFFFF.
- Font family: DM Sans.
- Font size: 18px desktop, 16px mobile.
- Font weight: 500.
- Minimum height: 56px.
- Horizontal padding: 32px.
- Border radius: 100px.
- No border.
- No shadow.
- No arrow.
- No additional icons.
- Center the text horizontally and vertically.
- Smooth 200ms background color transition.

Ensure accessible WCAG AA text contrast. If necessary, darken the blue button background slightly while preserving its original hue.

Primary buttons should have a simple, clean pill shape.

## Secondary text button

Use this variant selectively inside informational cards and for secondary navigation actions.

- Transparent background.
- Text color: #352D28.
- Font size: 16px.
- Font weight: 500.
- No border.
- No shadow.
- Right-pointing arrow icon, 20px.
- Gap between text and arrow: 12px.
- On hover, move the arrow 4px to the right.
- Smooth 200ms transition.

Do not add secondary buttons to cards that do not require an interactive action.

Do not create additional button styles without a specific design requirement.

# 4. Header

Create a clean horizontal header on the same neutral background as the hero.

Desktop layout:

- Original clinic logo on the left.
- Navigation links in the center.
- Primary CTA button on the right.

Use the original uploaded clinic logo. Do not recreate, redraw, recolor, or modify it.

Logo width: approximately 240–260px.

Navigation items:

- Nosotros
- Servicios
- Ubicación
- Preguntas frecuentes

Navigation styling:

- DM Sans.
- Font size: 16px.
- Font weight: 500.
- Text color: #352D28.
- Gap between navigation links: 32px.

Header CTA button:

“Agenda la cita”

Use the global primary button component without an arrow or icon.

Header height: approximately 96px.

Keep the header minimal, without shadows or heavy borders.

On mobile, display the original logo and a hamburger menu.

# 5. Hero — main composition

Create a two-column layout inspired directly by the attached screenshot.

- Left column: approximately 45% of the available width.
- Right column: approximately 55%.
- Column gap: 32px.
- Vertically center the content in the left column.
- Desktop image height: approximately 480–520px.
- Top spacing after the header: 24–32px.

Preserve the visual proportions and composition of the attached reference.

## Left column

### Location pill

Start with a small location pill above the main headline.

Exact text:

“Maryland · Cerca de Westfield Wheaton Mall”

Styling:

- Background: #DCEBF7.
- Text color: #352D28.
- Small blue location pin icon.
- Icon color: #009ACB.
- Icon size: 20px.
- Font size: 16px.
- Font weight: 500.
- Minimum height: 40px.
- Horizontal padding: 20px.
- Gap between icon and text: 10px.
- Fully rounded corners.
- Width should adapt to the content.

Add 24–32px of spacing below the location pill.

### Main headline

Exact H1 text:

“¿Cuándo fue el último chequeo dental de tu hijo?”

Use large DM Sans typography:

- Font size: approximately 68px on desktop.
- Font weight: 600.
- Line-height: 1.08.
- Letter-spacing: -0.045em.
- Text color: #352D28.

The headline should occupy approximately three lines on a large desktop screen, depending on the available width.

Keep the typography clean, expressive, and spacious.

Add one small playful yellow hand-drawn accent near the headline, as shown in the attached reference. Use three simple decorative strokes.

Keep this accent subtle and ensure it does not overlap the text.

Do not add handwritten underlines, circles, or additional decorative graphics.

Do not add a subtitle, description, paragraph, or additional marketing copy below the headline.

### Main CTA

Add the primary CTA button 32px below the headline.

Exact button text:

“Agenda la cita de tu hijo”

Use the global primary button component:

- Blue background.
- White text.
- Fully rounded corners.
- No arrow or additional icon.

## Right column

Use the original uploaded family photograph.

- Preserve the original people, faces, expressions, and clinic interior.
- Do not generate a replacement photograph.
- Do not alter the appearance of the people.
- Use object-fit: cover with an appropriate object-position.
- Keep all family members visible as much as possible.
- Apply large rounded corners of approximately 40px.
- Do not add a colored overlay or gradient.

### Spanish-language sticker

Add a small pastel yellow sticker overlapping the upper-right corner of the photograph.

Exact text:

“¡Hablamos español!”

Sticker styling:

- Background: #FFF09A.
- Text color: #352D28.
- Font family: DM Sans.
- Font size: approximately 24px.
- Font weight: 600.
- Line-height: 1.1.
- Organic rounded shape.
- Slight rotation of approximately 6 degrees.
- Thin white outline.
- Optional three small blue decorative strokes outside the sticker.

Keep the sticker visually lightweight and do not cover the faces.

This should be the main playful decorative element of the hero.

# 6. Hero — bottom Bento cards

Directly below the main two-column hero, create a row of two informational cards.

The cards must align with the main hero grid and have equal heights on desktop.

- Top spacing: 24px.
- Gap between cards: 24px.
- Approximate desktop height: 260px.
- Left card: 45% of the available width.
- Right card: 55% of the available width.
- Border radius: 28px.
- Internal padding: 32px.

Allow the cards to grow vertically if necessary to accommodate the content without clipping.

Do not add a third card or an additional photograph.

## Left card — $150 dental offer

Background: #FFF09A.

All text color: #352D28.

Top heading:

“¿No tienes seguro dental?”

Heading styling:

- Font size: 28px.
- Font weight: 600.
- Line-height: 1.2.

Below the heading, create a horizontal composition with the large price on the left and the offer details on the right.

Price:

“$150”

Price styling:

- Font size: approximately 112px.
- Font weight: 600.
- Line-height: 1.
- Letter-spacing: -0.05em.

Add a thin vertical divider between the price and the offer details.

Use a subtle warm brown divider with approximately 40% opacity.

Offer details:

“Chequeo dental”

“Examen · Radiografías”

“Aplicación de flúor”

Typography:

- “Chequeo dental”: 24px, font-weight 600.
- Remaining details: 18px, font-weight 400.
- Line-height: 1.4.

Vertically center the price and offer details.

Keep the card minimal and typography-focused.

Do not add extra illustrations, badges, buttons, or promotional copy.

## Right card — service areas

Background: #EDE2F8.

All text color: #352D28.

Heading:

“Estamos recibiendo nuevos pacientes de:”

Heading styling:

- Font size: 28px.
- Font weight: 600.
- Line-height: 1.2.

Below the heading, display the following locations as individual rounded tags:

- Kensington
- Rockville
- North Bethesda
- Aspen Hill
- Rockville Pike
- Takoma Park
- Garrett Park
- College Park
- Laurel

Use a flexible wrapping layout with 8–12px gaps.

Tag styling:

- Background: #FFFFFF.
- Text color: #352D28.
- Font size: 16px.
- Font weight: 500.
- Vertical padding: 8px.
- Horizontal padding: 18px.
- Fully rounded corners.
- No shadows.
- No borders.
- Width should adapt to the text.

Highlight Kensington using the pastel yellow background (#FFF09A).

Add the following text after the location tags:

“Y comunidades cercanas.”

Use 16px slightly italic typography.

If there is enough space, position this text next to the final row of tags, separated by a thin vertical divider, as shown in the reference.

The location tags are informational, not interactive buttons.

These locations represent communities served by the clinic, not separate clinic branches.

# 7. Responsive design

Make the layout fully responsive without horizontal overflow.

## Desktop — 1200px and above

- Preserve the two-column hero composition.
- Preserve the two-card Bento layout.
- Maintain consistent column alignment.
- Keep the composition close to the attached screenshot.
- Use generous whitespace and large typography.

## Tablet — 768px to 1199px

- Horizontal padding: 32px.
- Reduce headline size to approximately 48–54px.
- Reduce card padding to 24px.
- Reduce gaps between elements to 20–24px.
- Adjust image proportions naturally.
- Allow the main hero columns and Bento cards to stack when there is insufficient space.
- Ensure all text remains readable without awkward line breaks.

## Mobile — below 768px

- Horizontal page padding: 20px.
- H1 font size: 36px.
- H1 line-height: 1.1.
- H2 font size: 30px.
- H3 font size: 22px.
- Body text: 16px.
- Primary buttons: 16px.
- Secondary text buttons: 16px.
- Location tags: 14px.
- Location pill text: 13–14px.
- Card padding: 24px.
- Card border radius: 24px.
- Image border radius: 28px.
- Gap between cards: 16px.
- Price typography: approximately 80px.

Stack the hero elements in this order:

1. Location pill.
2. Main headline.
3. Primary CTA.
4. Family photograph with the Spanish-language sticker.
5. Yellow $150 offer card.
6. Lavender service areas card.

The main CTA should be full-width on mobile.

Allow the location pill and location tags to wrap naturally. Do not truncate any location names.

Adapt the price card layout to the available width. If necessary, place the offer details below the price instead of forcing a horizontal layout.

Reduce the size of the decorative strokes and Spanish-language sticker on mobile.

Avoid fixed card heights on mobile.

Do not simply scale down the desktop layout. Create a carefully designed mobile composition.

# 8. Animation and interactions

Keep animations subtle and minimal.

- Primary buttons: smooth background color transition on hover.
- Secondary text buttons: subtle arrow movement on hover.
- Optional gentle fade-in animation for the hero content and cards.
- No excessive bouncing, floating, or rotating animations.
- No heavy parallax effects.
- Respect prefers-reduced-motion.

The website should feel polished without distracting visitors from the main booking action.

# 9. Technical requirements

- Use reusable React components.
- Define global design tokens using CSS variables or the Tailwind theme.
- Create reusable primary and secondary button components.
- Create reusable typography, container, card, and tag components.
- Use semantic HTML and accessible UI elements.
- Set the document language to es-US.
- Use Lucide icons with consistent stroke widths.
- Use SVG for simple decorative accents.
- Keep text, buttons, cards, and tags as real HTML elements.
- Do not render the attached reference screenshot as a background image.
- Optimize the original family photograph for web performance.
- Maintain visible keyboard focus states.
- Ensure accessible text contrast.
- Use a shared booking action for all primary CTA buttons.
- Until the real booking destination is provided, keep the booking integration clearly marked as pending.
- Do not invent additional clinic information, reviews, statistics, or medical claims.
- Do not rewrite or translate the provided Spanish content.
- Do not generate additional landing page sections yet.

# 10. Final design requirements

The final result should look like a custom-designed, modern healthcare website rather than an AI-generated template.

Prioritize:

- Visual accuracy to the attached reference.
- Clean editorial typography.
- Deep warm brown text instead of dark purple.
- Blue primary buttons without arrows.
- Consistent spacing and alignment.
- Balanced pastel color distribution.
- Generous whitespace.
- Minimal decorative elements.
- High-quality responsive design.

The attached screenshot is the primary composition reference. However, the updated design system and color specifications in this prompt take priority over the screenshot.

Maintain this design system throughout all future landing page sections.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e423a8b1-af66-4edc-aad1-82e5106fe484).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

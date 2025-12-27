# Photographer / Videographer Landing Page

A modern, high-conversion landing page template for photographers and videographers built with React + Vite + Tailwind CSS.

## Features

- **Cinematic Dark Design**: Dark background with purple/blue/gold gradient accents
- **Multi-language Support**: Armenian (default), English, Russian with a language switcher (flags)
- **Mobile-First**: Fully responsive design optimized for all devices
- **Sticky Mobile CTA**: WhatsApp booking button always visible on mobile
- **Fast Loading**: Vite + optimized assets
- **Lead Generation**: WhatsApp and phone call CTAs throughout
- **Editable Content**: Centralized config (`src/config/photographer.js`) + translations (`src/i18n/translations.js`)

## Sections

1. **Hero** - Headline + subheadline + CTAs (WhatsApp booking + Call) + stats
2. **Services** - Photography, Videography, Event coverage, Editing & post-production
3. **Portfolio** - Filterable gallery (photos/videos placeholders)
4. **Why Choose Us** - Key differentiators (equipment, creative approach, experience, on-time delivery)
5. **Pricing** *(optional)* - Packages (Basic/Standard/Premium)
6. **Testimonials** - Client reviews with star ratings
7. **Call to Action** - Final WhatsApp CTA + trust indicators
8. **Contact** - Phone, WhatsApp, location, availability
9. **Footer** - Quick links + social platforms + contact info

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

Edit the `src/config/photographer.js` file to customize:

- Brand name / logo
- Phone / WhatsApp / email
- Location & availability (per-language)
- Social links
- Services, portfolio items, pricing packages, testimonials

Update translations in `src/i18n/translations.js`.

### Example Configuration

```javascript
export const photographerConfig = {
  name: 'Your Brand Name',
  phone: '+374 00 123 456',
  whatsapp: '+37400123456',
  location: {
    hy: 'Երևան, Հայաստան',
    en: 'Yerevan, Armenia',
    ru: 'Ереван, Армения'
  },
  // ... more options
};
```

## Creating a New Landing Instance

To create a landing page for another photographer/videographer:

1. Duplicate the entire project folder
2. Update `src/config/photographer.js` with the new brand information
3. Update translations (optional) in `src/i18n/translations.js`
4. Update SEO/meta tags in `index.html`
5. Deploy

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **i18next** - Internationalization
- **Lucide React** - Icons

## Project Structure

```
photo-video-grapher-light/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── WhyUs.jsx
│   │   ├── Pricing.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CallToAction.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── StickyMobileCTA.jsx
│   ├── config/
│   │   └── photographer.js      # ⭐ Main configuration file
│   ├── i18n/
│   │   ├── index.js
│   │   └── translations.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## License

MIT

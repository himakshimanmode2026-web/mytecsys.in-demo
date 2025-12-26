# MytecSys Corporate Website

A modern, professional corporate website for MytecSys - an enterprise IT solutions provider.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: CSS Modules (No Tailwind)
- **Language**: TypeScript
- **Fonts**: Inter, Poppins (Google Fonts)

## Features

- Fully responsive design
- Modern corporate aesthetics
- Smooth animations and transitions
- SEO-optimized pages
- Contact form with validation
- Animated statistics counter

## Pages

1. **Home** - Hero, About, Services, Industries, Why Us, Stats, Tech Stack, Testimonials, Contact CTA
2. **Services** - Detailed service offerings
3. **About** - Company story, mission, vision, values, leadership
4. **Industries** - Sectors served with challenges and solutions
5. **Contact** - Contact form and company information

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone or download the project
cd nextjs-mytecsys

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Netlify

1. Push your code to GitHub
2. Import project in [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `.next`

## Project Structure

```
nextjs-mytecsys/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── globals.css         # Global styles
│   │   ├── services/           # Services page
│   │   ├── about/              # About page
│   │   ├── industries/         # Industries page
│   │   └── contact/            # Contact page
│   └── components/
│       ├── Header/             # Navigation header
│       ├── Footer/             # Site footer
│       ├── Hero/               # Hero section
│       ├── About/              # About section
│       ├── Services/           # Services grid
│       ├── Industries/         # Industries section
│       ├── WhyChooseUs/        # Value propositions
│       ├── Stats/              # Animated statistics
│       ├── TechStack/          # Technology logos
│       ├── Testimonials/       # Client testimonials
│       └── ContactCTA/         # Contact call-to-action
├── package.json
├── next.config.js
└── tsconfig.json
```

## Customization

### Colors

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --primary-blue: #0066cc;
  --primary-dark: #004499;
  --accent-blue: #00d4ff;
  /* ... */
}
```

### Content

Update content directly in component files or create a separate data file for easy management.

## License

MIT License - Feel free to use for personal or commercial projects.

# Amritsar Through the Eyes of Movodream

A premium cinematic landing page showcasing Amritsar's soul through immersive storytelling, inspired by Movodream's visual identity.

## Features

- **Cinematic Design**: Dark luxury UI with gold accents and smooth animations
- **Smooth Scrolling**: Lenis-powered smooth scroll experience
- **Advanced Animations**: Framer Motion and GSAP for cinematic transitions
- **Responsive Layout**: Optimized for all devices
- **Premium Typography**: Clash Display and Inter fonts

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **Smooth Scroll**: Lenis
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Clash Display, Inter)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) to view the site.

## Media Assets Required

To complete the cinematic experience, add the following media files to the `public/` directory:

### Videos
- `hero-video.mp4` - Fullscreen cinematic video of Amritsar (drone footage, golden hour)
- Additional video placeholders for sections

### Images
- `golden-temple.jpg` - High-resolution Golden Temple image
- `heritage-street.jpg` - Colonial architecture photo
- `hall-bazaar.jpg` - Market scene
- `punjabi-food-*.jpg` - Food photography (5 images)
- `jallianwala-bagh.jpg` - Memorial site
- `gallery-*.jpg` - 9 cinematic gallery images

### Recommended Media Style
- Drone footage for aerial shots
- Golden hour cinematography
- Moody color grading
- Slow-motion cultural clips
- Reflections and atmospheric visuals
- Premium cinematic photography

## Project Structure

```
app/
├── globals.css          # Global styles and custom CSS variables
├── layout.tsx           # Root layout with fonts and metadata
└── page.tsx             # Main landing page component

public/
└── [media files]        # Images and videos
```

## Customization

### Color Scheme
- Background: `#050505` (deep black)
- Surface: `#0D0D0D` (dark gray)
- Text: `#FAFAFA` (soft white)
- Accent Gold: `#D4AF37`
- Accent Glow: `#FFCC70`

### Typography
- Display: Poppins (headings)
- Body: Inter (paragraphs)

## Deployment

Deploy to Vercel for optimal performance:

```bash
npm run build
```

The site is optimized for static generation and will work perfectly on Vercel's edge network.

## License

This project is created for showcasing Amritsar through cinematic storytelling.

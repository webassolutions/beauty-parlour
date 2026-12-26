# Rose Aura Beauty Salon (React + Vite)
Needs Node.js 18 or newer.

    npm install
    npm run dev      # open the printed localhost address
    npm run build    # production files in dist/

## Customise
- Salon details, prices, offers, team, images: `src/data/data.js`
- Colours and layout: `src/styles/main.css`

## Before going live
- Name, address, phone, email, reviews and team are placeholders.
- Photos load from Unsplash links (internet needed); a pink placeholder shows if one fails. Replace with your own.
- Before/after is a filter effect on one photo, not a real transformation.
- Forms are demo only and send nothing.
- Hosting: route all paths to index.html.

## Animation
GSAP ScrollTrigger (reveals, parallax, counters), Lenis (smooth scroll), Framer Motion (loader, headings, transitions). All reduced for `prefers-reduced-motion`.
"# beauty-parlour" 

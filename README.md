# Love Post · A letter for Kittu

A handmade digital scrapbook for Letter Writing Day, built with React, Vite, Framer Motion, Lucide and vanilla CSS. Opening the wax-sealed envelope reveals a letter, a Polaroid album, six folded notes, a long-distance apology, an original Hindi verse and a final surprise. The bundled instrumental starts only when the reader presses **Play music**.

## Local setup

Use Node.js 22.12 or newer and npm. From a terminal signed in to the private GitHub repository:

```sh
git clone https://github.com/harshit0418/kittu-letter-day.git
cd kittu-letter-day
npm ci
npm run dev
```

Open the local URL printed by Vite. To preview the optimized production version:

```sh
npm run build
npm run preview
```

## Personalize the scrapbook

| To change | Edit |
| --- | --- |
| Nickname, welcome note, main letter, signature, apology, poem or ending | `src/data/letterContent.js` |
| The interactive diary notes | `src/data/reasons.js` |
| Photo order, filenames, captions and image descriptions | `src/data/memories.js` |
| Music filename or track title | The `music` object in `src/data/letterContent.js` |

**Photos.** Replace `public/assets/photos/photo-1.jpg`, `photo-2.jpg` and `photo-3.jpg` with personal photographs. The starter images are illustrations. Edit each caption and alt text to describe the real picture. Additional entries in the memories array appear automatically. Paths start at `assets/`. Portrait and landscape images both fill the same 8:7 print area, so check the crop on a phone.

**Music.** The project includes an original short instrumental called *Little Waltz*. Replace `public/assets/music/little-waltz.mp3` with an MP3 you have permission to share, or put a different filename in that folder and update `music.path`. Set `music.title` to the new title. The player loops the track and supports play, pause, mute and unmute.

## Deployment

Import this private repository into Vercel or Netlify, grant the host access to this repository, and choose `main`. Use the repository root as the project directory and a supported Node.js version.

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output / publish directory | `dist` |
| Environment variables | None |

Netlify can read the checked-in `netlify.toml`. On Vercel, select the Vite preset. This is a single-page experience at the root URL. Opening a chapter changes React state and scrolling within the page, so there are no deep routes to rewrite. Review the host’s site-access setting before sharing personal photos. A private source repository and the hosted website have separate visibility settings.

## Project structure


```text
kittu-letter-day/
├── public/
│   ├── assets/
│   │   ├── fonts/
│   │   │   ├── caveat-LICENSE.txt
│   │   │   ├── dm-sans-LICENSE.txt
│   │   │   └── playfair-display-LICENSE.txt
│   │   ├── music/
│   │   │   ├── README.md
│   │   │   └── little-waltz.mp3
│   │   ├── photos/
│   │   │   ├── README.md
│   │   │   ├── photo-1.jpg
│   │   │   ├── photo-2.jpg
│   │   │   └── photo-3.jpg
│   │   └── textures/
│   │       └── grain.png
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── annotation-arrow.svg
│   ├── components/
│   │   ├── Envelope/
│   │   │   ├── Envelope.css
│   │   │   └── Envelope.jsx
│   │   ├── FloatingDecorations/
│   │   │   ├── FloatingDecorations.css
│   │   │   └── FloatingDecorations.jsx
│   │   ├── MusicPlayer/
│   │   │   ├── MusicPlayer.css
│   │   │   └── MusicPlayer.jsx
│   │   └── SectionDivider/
│   │       ├── SectionDivider.css
│   │       └── SectionDivider.jsx
│   ├── data/
│   │   ├── letterContent.js
│   │   ├── memories.js
│   │   └── reasons.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── sections/
│   │   ├── DistanceApology/
│   │   │   ├── DistanceApology.css
│   │   │   └── DistanceApology.jsx
│   │   ├── FinalSurprise/
│   │   │   ├── FinalSurprise.css
│   │   │   └── FinalSurprise.jsx
│   │   ├── LoveLetter/
│   │   │   ├── LoveLetter.css
│   │   │   └── LoveLetter.jsx
│   │   ├── Memories/
│   │   │   ├── Memories.css
│   │   │   └── Memories.jsx
│   │   ├── Reasons/
│   │   │   ├── Reasons.css
│   │   │   └── Reasons.jsx
│   │   ├── Shayari/
│   │   │   ├── Shayari.css
│   │   │   └── Shayari.jsx
│   │   └── Welcome/
│   │       ├── Welcome.css
│   │       └── Welcome.jsx
│   ├── styles/
│   │   ├── animations.css
│   │   ├── global.css
│   │   ├── responsive.css
│   │   └── variables.css
│   ├── utils/
│   │   └── assetPaths.js
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── README.md
├── index.html
├── netlify.toml
├── package-lock.json
├── package.json
└── vite.config.js
```

## Verification

The production build was opened in Chromium. Layout checks covered 320×640, 360×800, 393×873, 412×915, 768×1024 and 1440×900 viewports, with the envelope sealed and the scrapbook open. Both states fit the viewport width. The keyboard envelope action moved focus to the letter, all three album illustrations loaded, all six diary notes opened and folded, and the final message opened and folded. Music play, pause, mute and unmute were exercised. The production page reported no application console errors during these checks. These were browser viewport tests, rather than a physical Android device test.

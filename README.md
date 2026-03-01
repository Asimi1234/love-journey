# 🌹 Love Journey — A Romantic Web Experience

> A beautiful, personalized web experience crafted to show someone how much you care.
> Built with React, Tailwind CSS, and a whole lot of love.

---

## ✨ What This Is

**Love Journey** is a private, passcode-protected romantic website you build and share with your girlfriend. It features:

- 🔒 **Passcode screen** — only she can enter with the code you share
- 🗺️ **10 roadmap seasons** — scroll-through journey with images, animated connector lines, and typewriter love letters
- 🎵 **Background music** — auto-plays your songs in order, loops forever
- 📸 **Memory gallery** — stacked polaroid photos she can swipe, which then burst into a heart and reform into a 3×3 grid
- 🌸 **Floating petals** — ambient romantic atmosphere throughout
- 💫 **Rich animations** — typewriter text, ink-draw connectors, bloom unlock, fade-ups

---

## 📁 Project Structure

```
love-journey/
│
├── public/
│   ├── index.html                  # App entry HTML
│   │
│   ├── images/
│   │   ├── roadmap/                ← PUT YOUR ROADMAP IMAGES HERE
│   │   │   ├── season-1.jpg
│   │   │   ├── season-2.jpg
│   │   │   ├── season-3.jpg
│   │   │   ├── season-4.jpg
│   │   │   ├── season-5.jpg
│   │   │   ├── season-6.jpg
│   │   │   ├── season-7.jpg
│   │   │   ├── season-8.jpg
│   │   │   ├── season-9.jpg
│   │   │   └── season-10.jpg
│   │   │
│   │   └── memories/               ← PUT YOUR MEMORY PHOTOS HERE
│   │       ├── memory-1.jpg
│   │       ├── memory-2.jpg
│   │       ├── memory-3.jpg
│   │       ├── memory-4.jpg
│   │       ├── memory-5.jpg
│   │       ├── memory-6.jpg
│   │       ├── memory-7.jpg
│   │       ├── memory-8.jpg
│   │       └── memory-9.jpg
│   │
│   └── music/                      ← PUT YOUR MUSIC FILES HERE
│       ├── song-1.mp3
│       ├── song-2.mp3
│       ├── song-3.mp3
│       ├── song-4.mp3
│       └── song-5.mp3
│
└── src/
    ├── App.jsx                     # Root component — ties everything together
    ├── index.js                    # React entry point
    ├── index.css                   # Global styles, Tailwind directives, animations
    │
    ├── data/
    │   └── content.js              ← ⭐ MAIN FILE TO CUSTOMIZE — your text, passcode, images list
    │
    ├── hooks/
    │   ├── useMusicPlayer.js       # Background music auto-play & looping logic
    │   └── useInView.js            # Scroll-triggered animation hook
    │
    └── components/
        ├── PasscodeScreen.jsx      # Lock screen with numpad
        ├── FloatingPetals.jsx      # Ambient falling petals background
        ├── HeroSection.jsx         # Opening screen with animated words
        ├── SeasonSection.jsx       # One roadmap chapter (image + typewriter text)
        ├── MemoryGallery.jsx       # Stacked polaroids → heart burst → 3×3 grid
        ├── ClosingSection.jsx      # Romantic closing message
        └── MusicIndicator.jsx      # Subtle waveform indicator in corner
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed on your computer:

| Tool | Version | Check |
|------|---------|-------|
| Node.js | v16 or higher | `node -v` |
| npm | v7 or higher | `npm -v` |

> **Don't have Node.js?** Download it from [nodejs.org](https://nodejs.org) — choose the LTS version.

---

### Step 1 — Install Dependencies

Open your terminal, navigate to the project folder, and run:

```bash
# Navigate into the project
cd love-journey

# Install all required packages
npm install
```

This will install React, Tailwind CSS, Framer Motion, and all other dependencies. It may take 1–2 minutes.

---

### Step 2 — Add Your Content

This is the most important step. Open `src/data/content.js` and customize:

#### 🔑 Change the Passcode
```js
export const PASSCODE = "1234"; // Change this to any number sequence you want
```

#### 💌 Edit Your Season Text
Each season has a `text` field — replace the placeholder writing with your real feelings:
```js
{
  id: 1,
  title: "The Beginning",        // The chapter title
  subtitle: "When it all started", // A short poetic subtitle
  image: "season-1.jpg",          // Your image filename
  text: `Write your real feelings here...`,
}
```

#### 📸 Update Memory Captions
```js
export const memoryImages = [
  { id: 1, src: "memory-1.jpg", caption: "Your real caption here 💕" },
  // Add more or remove entries as needed
];
```

#### 🎵 Update Music Filenames
```js
export const musicPlaylist = [
  "your-actual-song.mp3",
  "another-song.mp3",
  // Match these exactly to the files in public/music/
];
```

---

### Step 3 — Add Your Files

#### Roadmap Images
- Place photos in: `public/images/roadmap/`
- Name them: `season-1.jpg` through `season-10.jpg`
- Recommended size: **800×1000px** or similar portrait ratio
- Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

#### Memory Photos
- Place photos in: `public/images/memories/`
- Name them: `memory-1.jpg`, `memory-2.jpg`, etc.
- Recommended size: **600×700px** — portrait ratio works best for the polaroid style
- Add as many as you like — just update the `memoryImages` array in `content.js`

#### Music Files
- Place songs in: `public/music/`
- Supported formats: `.mp3` (recommended), `.ogg`, `.wav`
- Songs play in order and loop back to the first when the playlist ends
- Make sure filenames in `musicPlaylist` array match your actual filenames **exactly** (case-sensitive)

---

### Step 4 — Run the App

```bash
npm start
```

This starts a local development server. Your browser will automatically open to:

```
http://localhost:3000
```

You'll see the passcode screen. Enter your passcode to preview the full experience! 🌹

---

### Step 5 — Build for Deployment (Optional)

When you're ready to share it online:

```bash
npm run build
```

This creates an optimized production build in the `build/` folder. You can then deploy it to:

- **Netlify** (recommended — free, drag & drop the build folder)
- **Vercel** (free, connect your GitHub repo)
- **GitHub Pages** (free hosting)

---

## 🌐 How to Deploy to Netlify (Easiest)

1. Go to [netlify.com](https://netlify.com) and create a free account
2. Run `npm run build` in your terminal
3. Drag and drop the `build/` folder onto the Netlify dashboard
4. Done — you'll get a shareable link like `https://your-site.netlify.app`
5. Share the link (and the passcode separately) with her!

> 💡 **Tip**: You can set a custom subdomain like `https://forheronly.netlify.app` in Netlify settings.

---

## 🎨 Customization Guide

### Colors
The color palette is defined in `tailwind.config.js`. The main accent colors are soft pinks, champagne golds, and lavender purples. To change them:

```js
// In tailwind.config.js → theme.extend.colors
blush: '#f9d0d8',       // Soft pink accents
champagne: '#f7e7ce',    // Warm gold tones
lavender: '#e8d5f5',     // Purple highlights
dustyrose: '#c9848c',    // Deeper rose
```

### Fonts
Three fonts are used — all loaded from Google Fonts:

| Font | Usage |
|------|-------|
| `Playfair Display` | Big titles and headings |
| `Cormorant Garamond` | Body text and season letters |
| `Dancing Script` | Romantic script accents |

### Adding More Seasons
In `src/data/content.js`, just add more entries to the `seasons` array. Each needs:
- `id` (unique number)
- `title`, `subtitle`, `text`
- `color` (background hex)
- `accentColor` (accent hex)
- `image` (filename in `public/images/roadmap/`)

### Adding More Memory Images
Add entries to `memoryImages` in `content.js`, and place the corresponding files in `public/images/memories/`. The gallery automatically adjusts.

---

## 🔒 Privacy Notes

- The passcode is stored in the code itself — it is not sent anywhere online
- Right-clicking is disabled on images to prevent easy saving
- If you want extra security, do not share the website URL publicly

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Images not showing | Check that filenames in `content.js` exactly match files in `public/images/` (case-sensitive) |
| Music not playing | Browser blocks autoplay — she just needs to click anywhere on the page first |
| `npm install` fails | Make sure Node.js 16+ is installed: `node -v` |
| Blank screen | Open browser console (F12) and check for errors |
| Fonts not loading | Check your internet connection — fonts load from Google Fonts |
| Build fails | Run `npm install` again, then `npm run build` |

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `react` + `react-dom` | Core UI library |
| `react-scripts` | Build tooling (Create React App) |
| `framer-motion` | Advanced animations |
| `tailwindcss` | Utility-first CSS styling |

---

## 💡 Tips for the Best Experience

- Use **portrait-oriented photos** for the roadmap sections
- Keep music files under **10MB each** for fast loading
- Test on **mobile** before sharing — she may open it on her phone
- Write the season texts in a quiet moment — let them come from the heart
- Consider deploying online rather than running locally so you can share a simple link
- Change the passcode to something meaningful to both of you

---

## ❤️ Final Note

> *The code is just the vessel. What makes this special is the intention behind every word you write and every photo you choose. Take your time with the content — that is what she will remember.*

---

Made with love 🌹

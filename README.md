<html>
  # 🎵 MBC — Aaya Na Kar

> *Some songs are written to be felt, not answered.*

A minimalist, atmospheric web experience built around the song **"Aaya Na Kar."**
Not a lyrics page. Not a message. Just a song, and a small dark room to sit with it in.

---

## 🌙 About

This project is built around one feeling: someone you've already let go of, arriving
anyway, uninvited, in a dream you didn't ask for. The design follows that mood —
low light, handwriting, a moon that keeps returning whether you asked it to or not.

**Not a message. Not a request. Just a song.**

---

## 🎧 The Song

**Aaya Na Kar**

🎵 Original Song: [Listen on YouTube](https://youtu.be/gYAzwOa-aug?si=ObwGQWOMKmDAQPNJ)
🎧 Spotify: [Listen on Spotify](https://open.spotify.com/track/14ewdZzoNT88nkSJjnMvL7)

---

## ✨ Features

- 🌙 A moon that phases as you scroll — new to full and back — echoing something that keeps returning on its own schedule
- ✨ Hero title fades and rises in on load, staggered line by line
- 🖋️ A torn-edge "diary entry" card for the intro
- 📜 Lyric stanzas that fade in line by line as you scroll to them
- 🎧 Embedded Spotify player + a link to the original on YouTube
- 📱 A scannable **Spotify scan code** for the track — links straight into the app, with a slow candlelit glow pulse
- 💫 Subtle drifting dust and grain texture for atmosphere
- 📱 Fully responsive, down to small phones
- ♿ Respects `prefers-reduced-motion` — all animation (moon phase, hero entrance, lyric fade, scan code glow) turns off if the visitor's system asks for it

No frameworks. No backend. No build step.

---

## 🛠️ Built With

- **HTML5**
- **CSS3** (custom properties, `clip-path`, `IntersectionObserver`-driven transitions)
- **Vanilla JavaScript** — no dependencies
- **Spotify Embed**
- **Google Fonts** — Cormorant Garamond, Noto Serif Devanagari, Spectral, Inter

---

## 📂 Project Structure

```text
MBC/
│
├── index.html      # markup + content
├── style.css       # all styling, theme tokens live at the top as CSS variables
├── script.js       # moon-phase scroll effect + lyric reveal on scroll
├── assets/         # reserved for any images/fonts you add later
└── README.md
```

---

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/MBC.git
```

Navigate into the project:

```bash
cd MBC
```

Open `index.html` in your browser. That's it — no build tools, no dependencies to install.

---

## ✍️ Adding the Real Lyrics

The lyric lines currently in `index.html`, inside the `<section class="lyrics">` block,
are **placeholder verses** written to match the song's mood — not the actual lyrics of
"Aaya Na Kar." They're marked with an HTML comment right above the first stanza.

To swap them in:

1. Open `index.html` and find `<section class="lyrics" id="lyrics">`.
2. Each verse lives in its own `<div class="stanza" data-stanza>` block.
3. Replace the text inside each `<p class="line">...</p>` with your lyric line.
4. Keep the `stanza` / `data-stanza` wrapper structure as-is — the scroll-reveal
   animation in `script.js` depends on it. You can add or remove stanzas freely;
   each one animates independently as it scrolls into view.

---

## 📱 Spotify Scan Code

The code in the "listen" section is Spotify's own official scan code for the track,
served directly from Spotify (`scannables.scdn.co`) — not a generic QR generator. It's
tinted to match the page and links straight to the track on tap or scan:

```html
<img src="https://scannables.scdn.co/uri/plain/svg/10141c/e7e0d3/640/spotify:track:14ewdZzoNT88nkSJjnMvL7" alt="…">
```

To reuse this for a different track, swap the track ID at the end of the URL, and
swap the two hex values (background, then foreground) to match your palette.

## 🎨 Design Notes

The palette stays dark and warm rather than typical "sad song" blue-grey: near-black
background, warm parchment text, a dried-rose accent, and a small amount of candle-gold
reserved for the moon and hover states. Type pairs a Devanagari display serif for the
title with Cormorant Garamond for italic, poetic moments and Spectral for reading.

Theme colors and fonts are all defined as CSS variables at the top of `style.css`
(`:root`), so the palette can be changed in one place without hunting through the file.

---

## 📱 Responsive Design

Tested down to small phone widths. Section padding, type scale, and the fixed moon
glyph all shrink at the `560px` breakpoint in `style.css`.

---

## ⚠️ Copyright & Credits

This project is a **fan-made / personal web-development project** created for
educational and creative purposes.

The song **"Aaya Na Kar"** and its lyrics, composition, and performance belong to
their respective copyright holders. This repository does not claim ownership of the
song or its lyrics, and the placeholder verses in `index.html` are original text
written for this project — not a transcription of the real song.

🎵 Original song: https://youtu.be/gYAzwOa-aug?si=ObwGQWOMKmDAQPNJ
🎧 Spotify: https://open.spotify.com/track/14ewdZzoNT88nkSJjnMvL7

If you are the copyright holder and have concerns regarding the use of copyrighted
material in this project, please contact the repository owner.

---

## 👨‍💻 Creator

### Aayan Shaikh

Built with:
**HTML • CSS • JavaScript • Music • Memories**

---

<p align="center">

### 🖋️ *Not a message. Not a request. Just a song.*

**Aaya Na Kar.**

</p>

---

⭐ If you like the project, consider giving the repository a star.

Made with 🖤 and a little bit of nostalgia.
</html>

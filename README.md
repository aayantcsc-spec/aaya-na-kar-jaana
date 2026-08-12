<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0A0D12,50:4C5A6B,100:8C5B62&height=200&section=header&text=Aaya%20Na%20Kar&fontSize=48&fontColor=E7E0D3&desc=a%20song,%20not%20a%20message&descAlignY=68&fontAlignY=38&animation=fadeIn" alt="Aaya Na Kar banner"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-0A0D12?style=for-the-badge&logo=html5&logoColor=E7E0D3" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-10141C?style=for-the-badge&logo=css3&logoColor=E7E0D3" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-8C5B62?style=for-the-badge&logo=javascript&logoColor=E7E0D3" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Spotify-1DB954?style=for-the-badge&logo=spotify&logoColor=white" alt="Spotify"/>
  <img src="https://img.shields.io/badge/No%20Framework-C9A369?style=for-the-badge&logoColor=0A0D12" alt="No Framework"/>
</p>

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
🎧 Spotify: [Listen on Spotify](https://open.spotify.com/track/14ewdZzoNT88nkSJjnMvL7?si=dc48383d1e8a4609)

---

## ✨ Features

- 🌙 A moon glyph that phases as you scroll — new to full and back — echoing something that keeps returning on its own schedule
- 🖋️ A torn-edge "diary entry" card for the intro
- 📜 Lyric stanzas that reveal as you scroll to them
- 🎧 Embedded Spotify player + a link to the original on YouTube
- 📱 A scannable **Spotify scan code** for the track — links straight into the app
- 📱 Fully responsive, down to small phones
- ♿ Respects `prefers-reduced-motion`

No frameworks. No backend. No build step.

---

## 🛠️ Built With

<p>
  <img src="https://img.shields.io/badge/-HTML5-0A0D12?style=flat-square&logo=html5&logoColor=E7E0D3" alt="HTML5"/>
  <img src="https://img.shields.io/badge/-CSS3-10141C?style=flat-square&logo=css3&logoColor=E7E0D3" alt="CSS3"/>
  <img src="https://img.shields.io/badge/-Vanilla%20JS-4C5A6B?style=flat-square&logo=javascript&logoColor=E7E0D3" alt="Vanilla JS"/>
  <img src="https://img.shields.io/badge/-Spotify%20Embed-1DB954?style=flat-square&logo=spotify&logoColor=white" alt="Spotify Embed"/>
  <img src="https://img.shields.io/badge/-Google%20Fonts-8C5B62?style=flat-square&logo=googlefonts&logoColor=white" alt="Google Fonts"/>
</p>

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

## ✍️ Adding the Real Lyrics

The lyric lines currently in `index.html`, inside the `<section class="lyrics">` block,
are **placeholder verses** written to match the song's mood — not the actual lyrics of
"Aaya Na Kar." They're marked with an HTML comment right above the first stanza.

To swap them in:

1. Open `index.html` and find `<section class="lyrics" id="lyrics">`.
2. Each verse lives in its own `<div class="stanza" data-stanza>` block.
3. Replace the text inside each `<p class="line">...</p>` with your lyric line.
4. Keep the `stanza` / `data-stanza` wrapper structure as-is — `script.js` depends
   on it to reveal each verse as it scrolls into view. You can add or remove
   stanzas freely.

---

## 📱 Spotify Scan Code

<p align="center">
  <img src="https://scannables.scdn.co/uri/plain/png/10141c/e7e0d3/640/spotify%3Atrack%3A14ewdZzoNT88nkSJjnMvL7" alt="Spotify scan code for Aaya Na Kar" width="200"/>
</p>

The code in the "listen" section is Spotify's own official scan code for the track,
served directly from Spotify (`scannables.scdn.co`) — not a generic QR generator. It's
tinted to match the page and links straight to the track on tap or scan:

```html
<img src="https://scannables.scdn.co/uri/plain/png/10141c/e7e0d3/640/spotify%3Atrack%3A14ewdZzoNT88nkSJjnMvL7" alt="…">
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
🎧 Spotify: https://open.spotify.com/track/14ewdZzoNT88nkSJjnMvL7?si=dc48383d1e8a4609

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

<p align="center">
  <a href="https://github.com/YOUR-USERNAME/MBC/stargazers">
    <img src="https://img.shields.io/badge/⭐-Star%20this%20repo-C9A369?style=for-the-badge&labelColor=0A0D12" alt="Star this repo"/>
  </a>
</p>

<p align="center">Made with 🖤 and a little bit of nostalgia.</p>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8C5B62,50:4C5A6B,100:0A0D12&height=120&section=footer" alt="footer wave"/>

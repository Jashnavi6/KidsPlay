# KidPlay

A bright, kid-safe video streaming web application built with pure HTML, CSS, and JavaScript — complete with custom SVG illustrations, an interactive animated HTML5 Canvas video player, playlists, favourites, watch history, live search, and a PIN-protected Parent Dashboard.

## Folder Structure

```text
kidplay/
├── index.html
├── pages/
│   ├── login.html
│   ├── categories.html
│   ├── favourites.html
│   ├── playlists.html
│   ├── history.html
│   ├── video-player.html
│   └── parent-dashboard.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── parent.css
├── js/
│   ├── main.js
│   ├── videos.js
│   ├── search.js
│   └── favourites.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── thumbnails/
└── README.md
```

## Included Video Library (30 Episodes)

- **🍉 CoComelon Rhymes** — *Wheels on the Bus*, *Bath Song*, *Baby Shark*, *The ABC Song*
- **🦜 Telugu Rhymes** — *Chitti Chilakamma (Infobells)*, *Vaana Vaana Vallappa*, *Chal Chal Gurram*, *Chitti Chilakamma 3D*
- **🎶 English Rhymes** — *Twinkle Twinkle Little Star*, *Old MacDonald Had a Farm*, *Johny Johny Yes Papa*, *Phonics Song A–Z*
- **🚀 Science, Stories, Art, Music, Animals & Math** — 12 additional KidPlay learning episodes

## Playing Real MP3 / MP4 Files

KidPlay plays real audio and video with no synthetic beeps or robotic voice:
- **Built-in Real MP4 Streams:** *Wheels on the Bus* and *Twinkle Twinkle Little Star* stream real H.264 `.mp4` videos directly from Internet Archive inside `<video controls>`.
- **Attach Any Real File in the Browser:** Click **🎧 Load Real MP3** (syncs with KidPlay's cartoon animation & lyrics) or **📁 Load Real MP4** (plays full real video & audio directly inside KidPlay).
- **Auto-Load Local Files Permanently:** Place files inside `assets/videos/` or `assets/audio/` and add `localFile: "assets/videos/your-file.mp4"` or `localAudio: "assets/audio/your-song.mp3"` to the matching video entry in `js/videos.js`.
- **YouTube Embed:** Available on `http://localhost` (VS Code Live Server) for uploads whose owners allow third-party embedding.

## How to Run in VS Code

1. Open the `C:\Users\jashn\kidplay` folder in VS Code.
2. Either:
   - Use the **Live Server** extension: right-click `index.html` → **Open with Live Server**, **or**
   - Run in the VS Code terminal:
     ```bash
     python -m http.server 8000
     ```
     and open `http://localhost:8000`.
3. Default **Parent Dashboard** PIN: **`1234`**.
4. Default **Login Page** demo account: `parent@kidplay.app` / `kidplay123` (or tap a Quick Kid Profile / create a new account at `pages/login.html`).

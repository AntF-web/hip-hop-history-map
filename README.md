# Hip-Hop History World Map Timeline

A GitHub Pages-ready interactive Leaflet web app showing key moments and cities in Hip-Hop history.

## Features

- Leaflet interactive world map as the main page element
- Chronological markers with popups
- Timeline player: previous / play-pause / next
- Animated route drawing between cities
- Search and category filters
- Responsive mobile/tablet/desktop layout
- Funky neon poster-inspired visual design

## Files

```text
hip-hop-world-map-timeline/
├── index.html
├── style.css
├── app.js
├── README.md
└── .nojekyll
```

## Run locally

Open `index.html` directly in your browser.

For a local server, you can also run:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload all files in this folder to the root of the repository.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
5. Save.
6. Your site will be published at your GitHub Pages URL.

## Customize the timeline

Open `app.js` and edit the `events` array.

Each event uses this structure:

```js
{
  era: "1973",
  year: 1973,
  city: "Bronx, New York City",
  coords: [40.8467, -73.9230],
  title: "DJ Kool Herc’s Back to School Jam",
  text: "Description here...",
  category: "Origins",
  tags: ["DJ Kool Herc", "breakbeats"],
  accent: "var(--gold)",
  color: "#facc15"
}
```

Categories currently used:

- `Origins`
- `Mainstream`
- `Regional`
- `Global`

## Credits

Map tiles by CARTO, data by OpenStreetMap contributors, rendered with Leaflet.


## Images

Timeline cards and the detail panel now try to load representative images dynamically from Wikipedia summaries, with a built-in stylized fallback image if no thumbnail is found.


## Audio examples

Each timeline moment includes an external listening reference. The project does not host copyrighted audio files; buttons open YouTube search/context pages for legal, lightweight GitHub Pages hosting.


## Social share preview image

This version includes `og-image.png` and Open Graph/Twitter Card meta tags in `index.html`, so sharing the deployed site on social networks should show a large preview image.

After publishing on GitHub Pages, some platforms may prefer an absolute image URL. If a platform does not pick up the image, replace `content="og-image.png"` with your full deployed URL, for example `https://your-user.github.io/your-repo/og-image.png`.

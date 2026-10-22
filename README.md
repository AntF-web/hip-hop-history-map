# Hip-Hop History — Chronological Timeline

GitHub Pages-ready interactive timeline without a world map. Includes images, audio example search links, filtering, details, player and social-preview metadata.

## Publish

Upload the contents of this directory to the root of a GitHub repository. Go to Settings → Pages → Deploy from a branch → `main` / `root`.

## Using the timeline

Select a card, click previous/next, or press play (7 seconds per moment). Filters and search update the timeline. The page retains all original historical moments. Photos are loaded from Wikipedia where available; otherwise stylized fallback images are shown. YouTube buttons search for relevant example recordings and do not host copyrighted audio.

## Social previews

`og-image.png` is included. For reliable previews on social media, replace relative `og:image` and `twitter:image` values with the complete HTTPS URL where your site is published (e.g. `https://YOURNAME.github.io/YOURREPO/og-image.png`).


## Languages

The site now includes English, French, and Spanish versions with a language switch on the main page.


Playback speed: 12 seconds per historical moment (edit `setInterval(nextEvent, 12000)` in `app.js` to change).

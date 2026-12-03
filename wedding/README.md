# Angelin weds Joseph: demo e-invitation

Static HTML, CSS and JavaScript. No build step. Internet is needed for photos and fonts.

## Folders
    index.html          page content
    css/style.css       design (colours at the top)
    js/config.js        date, music path, reception map
    js/main.js          countdown, music, animations
    assets/images/      artwork
    assets/audio/       add your song here
    CREDITS.md          photo sources

## Run locally
Double-click index.html, or run `python3 -m http.server 8000` in this folder
and open http://localhost:8000

## Deploy
- Netlify: drag this folder onto https://app.netlify.com/drop
- GitHub Pages: upload the files to a repository, then Settings > Pages > deploy from main branch
- Any web host: upload the folder contents to the public web directory

## Before publishing
1. Add assets/audio/wedding-song.mp3 (you need the rights to the song).
2. Paste the reception map link into js/config.js.
3. Replace parent names, photos and messages in index.html.
4. To change the date, edit js/config.js AND search index.html for "2027"
   (title and sharing description).
5. Check the church directions link opens the right place.

ABHISHA.com — Simple Dark Portfolio

What this project contains:
- `index.html` — main page layout and content (sections are commented so you can customize)
- `styles.css` — dark theme styles with clear comment sections for typography, hero, services, portfolio, modal, and responsive rules
- `main.js` — simple JS with comments for menu toggling, opening the modal preview, and handling the contact form (placeholder)

How to customize:
- Change the site name in `index.html` (logo/title) and footer.
- Update services in the Services section of `index.html`.
- Replace portfolio thumbnails or change the `data-video` attribute on `.portfolio-item` elements to point to your videos.
- The modal loads the `data-video` URL into the `<video>` tag; you can host the MP4 files yourself or use an external URL.
- Hook the form in `index.html` to your backend or an email service to capture leads (see `main.js` contact form placeholder).

Notes:
- No build tools needed — open `index.html` in a browser to view the site.
- For production, host your MP4 files with CORS enabled or use transcoded versions for smaller sizes (H.264/AAC MP4 recommended).

# MHTCET Unlocked 2027

Static website for **MHTCET Unlocked 2027**, an independent student education team helping Maharashtra 12th HSC (PCM & PCB) students with Boards, MHT-CET 2027 strategy, and CAP admission counselling.

## Tech Stack
- Pure HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript (no frameworks, no build step)

## File Structure
- `index.html` — Main single-page website
- `styles.css` — Custom scroll offset, reduced-motion, and reveal styles
- `script.js` — `CONFIG` object and all interactive behavior
- `404.html` — Custom 404 page
- `assets/logo.png` — Brand logo
- `assets/favicon.png` — Browser tab favicon
- `vercel.json` — Clean URLs configuration for Vercel

## Configuration
All site settings are in the `CONFIG` object at the top of `script.js`:
- `youtubeUrl`: Replace `""` with your YouTube channel URL when ready. While empty, the YouTube button stays hidden.
- `examDate`: Set the official MHT-CET 2027 exam date in ISO format (e.g., `"2027-04-15T09:00:00+05:30"`) when announced by the State CET Cell. While empty, it displays `"Exam date to be announced by the CET Cell"`.

## Local Preview
Serve the root directory with any static HTTP server:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Deployment
Deploy directly to Vercel as a static site (no build command required, output directory `.`).

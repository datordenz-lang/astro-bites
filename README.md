[README.md](https://github.com/user-attachments/files/25356851/README.md)
# Simple Login Page

This is a minimal static login page (demo-only).

Files created:

 - `index.html` — login page
 - `signup.html` — signup page
 - `styles.css` — layout and background
 - `script.js` — demo form handling (client-side only)

Run locally

Using Python 3 (serves files on http://localhost:8000):

```bash
```powershell
cd c:\workspace
py -3 -m http.server 8000
```

Then open http://localhost:8000/index.html in your browser.

Quick preview (VS Code): install the Live Server extension and click "Go Live" on `index.html`.

Demo credentials (client-side only)

- Email: user@example.com
- Password: password123

Change the full-page background

- Place your image at `images/bg.jpg` and keep the `.has-image` class on the background `div`.
- Or edit `styles.css` and update the `.login-bg.has-image { background-image: url('path/to/your-image.jpg') }` rule.

Deploying the site

- GitHub Pages (free): push this repo and enable Pages in repo Settings (or name repo `USERNAME.github.io`).
- Netlify / Vercel: connect your GitHub repo or drag-and-drop the built folder for instant deploys.
- Surge: `npm i -g surge` then `surge` from the project folder for a quick URL.

Notes & next steps

- This is a demo-only frontend. Implement a secure backend with HTTPS, hashed passwords, and server-side validation before using in production.
- Consider adding tests, linting, and CI/CD for automated deploys.

License

Add a license file if you plan to publish this project publicly.


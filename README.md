# Heavenly Bakes

A simple, static frontend website for a bakery — built with plain **HTML**, **CSS**, and **JavaScript**.  
No backend required — just static files you can open in a browser or serve with any static server.

---

## 🔧 Tech Stack

- HTML
- CSS (plain or preprocessed if you later add one)
- JavaScript (vanilla)
- No build tools required (unless you choose to add them)

---

## 📂 Project Structure (example)

```
Heavenly_Bakes/
├── index.html
├── about.html           # (if present)
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/              # product images, logos, etc.
├── assets/              # fonts, icons, etc.
└── README.md
```

*(Paths may vary — adjust to match your repo.)*

---

## 🚀 How to run locally

### Option A — Open directly (quickest)
Double-click `index.html` or open it in your browser:
```
file:///path/to/Heavenly_Bakes/index.html
```
> Note: Some browser features (fetch/XHR, module imports) may be restricted when opened via `file://`. If you use `fetch()` to load JSON, use a local server (Options B or C).

### Option B — Serve with Python (no install if Python is installed)

For Python 3:
```bash
cd path/to/Heavenly_Bakes
python -m http.server 8000
```
Then open: `http://localhost:8000`

### Option C — Serve with Node (http-server)

If you have Node.js:
```bash
npm install -g http-server
cd path/to/Heavenly_Bakes
http-server -p 8080
```
Then open: `http://localhost:8080`

### Option D — VS Code Live Server
If you use VS Code, install the **Live Server** extension, open the folder, and click **Go Live**.

---

## 📦 Deployment

You can deploy this static site easily:

- **GitHub Pages** (recommended for quick hosting)
  1. Push repo to GitHub.
  2. In repository **Settings → Pages**, choose branch `main` (or `gh-pages`) and folder `/ (root)` or `/docs`.
  3. Save — site will be available at `https://<username>.github.io/<repo>/`.

- **Netlify / Vercel / Surge** — drag-and-drop the `index.html` or connect the repo for automatic deploys.

---

## ✅ Features (typical)

- Product listing (cards with images & descriptions)  
- Contact / order form (may be static unless wired to a backend)  
- Responsive layout for mobile & desktop  
- Image gallery / testimonials (optional)

---

## 🛠️ Customization Tips

- Add a `manifest.json` and service worker to make it a PWA.  
- Use a CSS preprocessor (Sass) for easier styling.  
- If you need dynamic data, add a lightweight backend or use a static JSON + fetch() with a static server.  
- Optimize images (WebP, compressed) for faster load.

---

## 🤝 Contributing

1. Fork the repository  
2. Create a branch: `git checkout -b feature/your-feature`  
3. Make changes and commit: `git commit -m "Add feature"`  
4. Push and open a Pull Request

---

## 📬 Contact

**Venu Venkatsai**  
GitHub: https://github.com/venuvenkatsai003


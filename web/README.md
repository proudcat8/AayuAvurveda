# Aayu Avurveda — web companion

A static, dependency-free companion site for the **Aayu Avurveda** Android app.

## Pages
- `index.html` — landing page, searchable herb library, daily rhythm, dosha quiz, APK download
- `404.html` — friendly not-found page

## Local preview
From this folder:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deploy
The site is deployed to **GitHub Pages** by the workflow in
[`.github/workflows/pages.yml`](../.github/workflows/pages.yml), which publishes the
contents of this `web/` folder on every push to `main`:

<https://proudcat8.github.io/AayuAvurveda/>

No build step is required.

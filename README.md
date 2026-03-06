Birka Mai & Rasmus — Bryllups-hjemmeside

Denne simple statiske hjemmeside er bygget til at blive publiceret via GitHub Pages.

Filer i projektet
- `index.html` – Hjemmesidens indhold.
- `styles.css` – Simpelt layout og styling.
- `script.js` – Ønskeliste (lokal redigering & persistence) og tilmeldingsknap.

Hvordan publiceres på GitHub Pages
1. Opret et nyt GitHub-repository (fx `birka-rasmus-bryllup`).
2. Tilføj filerne, commit og push til `main`:

git init
git add .
git commit -m "Initial site for Bryllup"
git branch -M main
git remote add origin <YOUR_GIT_URL>
git push -u origin main

3. Gå til repository > Settings > Pages og vælg branch `main` (root) som kilde. Gem.
4. Efter et par minutter vil din side være tilgængelig på https://<your-username>.github.io/<repo>.

Bemærkninger
- Ønskelisten gemmes i brugerens localStorage — ændringer er lokale og synlige kun i den browser, hvor de er lavet. Du kan eksportere som JSON fra knappen.
- Tilmeldingsknappen bruger `mailto:` og åbner brugerens mailklient (den sender ikke en automatisk mail fra siden).

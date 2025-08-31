# Association Femmes & Droit — Site vitrine (Next.js 14 + Tailwind)

## Démarrage (local)
```bash
npm install
npm run dev
# Ouvrir http://localhost:3000
```

Créez `.env.local` à partir de `.env.local.example` et complétez les variables.

## Déploiement Vercel (recommandé)
1. Créez un nouveau projet Vercel et **importez ce dossier** (ou poussez-le sur GitHub puis import).
2. Dans **Settings → Environment Variables**, ajoutez les variables de `.env.local`.
3. Déployez. L’URL publique sera générée automatiquement.

## Routes API
- `POST /api/contact` — Envoie un email (Nodemailer). Body JSON: `{ name, email, message }`.
- `GET /api/linkedin` — Renvoie un tableau de posts LinkedIn [{ id, url, title, text, image, createdAt }].
  - **Option A**: configurez `LINKEDIN_ACCESS_TOKEN` + `LINKEDIN_ORG_ID`.
  - **Option B**: mettez `LINKEDIN_FEED_JSON_URL` (JSON proxy Zapier/Make).
  - Fallback statique sinon.

# Artisan Michel Renovation

Site vitrine administrable pour Artisan Michel Renovation : couverture, maconnerie, peinture, blog, formulaire de contact, demandes de devis et espace admin.

Le projet est compatible avec une offre Hostinger PHP/MySQL. Node.js n'est pas necessaire en production.

## Lancer le projet en local

Terminal 1, frontend Vite :

```bash
npm install
npm run dev
```

Site public :

```text
http://localhost:5173
```

Admin :

```text
http://localhost:5173/admin.html
```

Terminal 2, API PHP locale :

```bash
npm run dev:api
```

Vite redirige automatiquement `/api` et `/uploads` vers `http://localhost:8000`.

## Build production

```bash
npm run build
```

Le dossier a uploader sur Hostinger est `dist/`, accompagne du dossier `api/`, de `api/config.php` et du dossier `uploads/`.

## Configuration backend

Copier `api/config.example.php` vers `api/config.php`, puis renseigner :

- `DB_HOST`
- `DB_NAME`
- `DB_USER`
- `DB_PASS`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `INSTALL_TOKEN`
- `MAIL_TO`
- `MAIL_FROM`

`api/config.php` est ignore par Git car il contient des informations sensibles.

## Installation MySQL

Apres upload sur Hostinger, ouvrir :

```text
https://votre-domaine.fr/api/install.php?token=VOTRE_INSTALL_TOKEN
```

Puis supprimer `api/install.php` du serveur.

## Verification API

Endpoint de test MySQL :

```text
https://votre-domaine.fr/api/health
```

Resultat attendu :

```json
{"status":"ok","database":"connected"}
```

## Architecture

- `src/views/` : vues frontend par page.
- `src/controllers/` : interactions frontend.
- `src/models/` : contenu, medias et fallback.
- `src/styles/` : CSS decoupe par zones.
- `src/admin.js` : interface d'administration.
- `api/` : API PHP/MySQL.
- `public/site-content.json` : contenu par defaut.
- `dist/` : build genere.

## Documentation

- Guide Hostinger : `docs/HOSTINGER_PHP_DEPLOYMENT_GUIDE.md`
- Audit securite/admin : `docs/SECURITY_ADMIN_AUDIT.md`
- Checklist finale : `docs/FINAL_RELEASE_CHECKLIST.md`
- Rapport technique : `docs/PROJECT_TECHNICAL_REPORT.md`

## Sauvegardes importantes

En production, sauvegarder :

- la base MySQL,
- le dossier `uploads/`,
- le fichier `api/config.php`.


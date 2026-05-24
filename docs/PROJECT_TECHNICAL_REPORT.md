# Rapport technique - Artisan Michel Renovation

## Objectif

Le projet est un site vitrine administrable pour Artisan Michel Renovation. Il presente les prestations, les pages internes, le blog, les formulaires de contact et de devis, ainsi qu'un espace d'administration protege.

## Stack technique

- Frontend : Vite, HTML, CSS, JavaScript vanilla.
- Backend : PHP compatible Hostinger.
- Base de donnees : MySQL.
- Authentification : sessions PHP.
- Emails : fonction PHP `mail()`.
- Uploads : fichiers stockes dans `uploads/`.

## Architecture

```text
src/
  controllers/
  models/
  styles/
  views/
api/
docs/
public/
dist/
```

## Frontend

- `src/views/` contient les vues par page.
- `src/views/layout-view.js` contient header, footer, modal devis et bouton flottant.
- `src/controllers/site-controller.js` gere les animations, menus, formulaires et interactions.
- `src/models/content-model.js` charge le contenu depuis `/api/settings`, puis fallback sur `public/site-content.json`.
- `src/models/media-model.js` centralise les images locales.
- `src/styles/` separe le CSS par zones : base, layout, home, pages, forms, admin et responsive.

## Backend PHP

Routes principales :

- `GET /api/health`
- `GET /api/settings`
- `PUT /api/admin/settings`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/public/posts`
- `GET /api/admin/posts`
- `POST /api/admin/posts`
- `PUT /api/admin/posts/{id}`
- `DELETE /api/admin/posts/{id}`
- `POST /api/quotes`
- `GET /api/admin/quotes`
- `PATCH /api/admin/quotes/{id}`
- `POST /api/contact`
- `POST /api/admin/uploads`

## Donnees MySQL

Tables creees par `api/install.php` :

- `users`
- `quotes`
- `contacts`
- `posts`
- `site_settings`

## Securite

- Mots de passe hashes avec `password_hash()`.
- Verification avec `password_verify()`.
- Requetes SQL preparees avec PDO.
- Routes admin protegees par session.
- Session regeneree apres login.
- Cookie admin `HttpOnly`, `SameSite=Lax`.
- Uploads limites en taille et type.
- Erreurs techniques masquees si `API_DEBUG` vaut `false`.

## Production Hostinger

En production, uploader :

- le contenu de `dist/`,
- le dossier `api/`,
- `api/config.php`,
- le dossier `uploads/`.

Apres installation MySQL, supprimer `api/install.php`.

## Limites connues

- L'envoi email depend de `mail()` Hostinger.
- Les medias sont lourds et peuvent etre optimises.
- Le test MySQL complet doit etre fait sur Hostinger car l'environnement local actuel n'a pas `pdo_mysql`.


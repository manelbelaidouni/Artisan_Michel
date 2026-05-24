# Rapport technique - Architecture et fonctionnement du projet

## 1. Vue d'ensemble

Le projet **Artisan Michel Rénovation** est un site vitrine professionnel avec un espace d'administration en ligne. Il présente les services de l'entreprise, les pages internes, les articles de blog, les formulaires de contact/devis et un outil d'édition pensé pour une personne qui ne sait pas coder.

Le projet est construit en deux parties :

- **Frontend** : site public + interface admin, développés en JavaScript moderne avec Vite.
- **Backend** : API PHP reliée à une base MySQL, adaptée à Hostinger sans hébergement Node.js.

L'objectif principal de l'architecture est de séparer le rendu visuel, les données, les interactions et la logique serveur afin que le site reste maintenable.

## 2. Technologies utilisées

### Frontend

- **HTML5** : fichiers d'entrée de chaque page.
- **CSS3** : animations, responsive, design premium, effets visuels, layout.
- **JavaScript ES Modules** : logique du site, rendu des pages, interactions et admin.
- **Vite** : serveur local, build de production, bundling des fichiers JS/CSS/assets.

### Backend

- **PHP 8+** : API serveur compatible avec l'hébergement Hostinger actuel.
- **MySQL / MariaDB** : stockage des réglages du site, articles, demandes de devis, messages contact et utilisateurs admin.
- **PDO** : connexion sécurisée à MySQL avec requêtes préparées.
- **Sessions PHP** : authentification admin.
- **mail() PHP** : envoi automatique des emails de contact et de devis.

### Déploiement

- **Hostinger Custom PHP/HTML website** : hébergement du frontend statique + API PHP.
- **public_html** : dossier de production contenant le site compilé, l'API PHP et les uploads.

## 3. Arborescence principale

```txt
client-couverture/
  api/
    .htaccess
    bootstrap.php
    config.example.php
    config.php
    index.php
    install.php

  docs/
    FINAL_RELEASE_CHECKLIST.md
    HOSTINGER_PHP_DEPLOYMENT_GUIDE.md
    PROJECT_TECHNICAL_REPORT.md
    SECURITY_ADMIN_AUDIT.md

  public/
    site-content.json

  src/
    admin.js
    main.js
    style.css

    controllers/
      site-controller.js

    models/
      content-model.js
      media-model.js

    styles/
      admin.css
      base.css
      forms.css
      home.css
      layout.css
      pages.css
      responsive.css

    views/
      about-view.js
      blog-view.js
      contact-view.js
      email-view.js
      faq-view.js
      home-view.js
      layout-view.js
      legal-view.js
      service-pages-view.js
      site-view.js
      view-helpers.js

    images/
      ...

  dist/
    fichiers générés par npm run build

  *.html
  package.json
  vite.config.js
```

## 4. Rôle des dossiers

### `src/`

Contient le code source du frontend. C'est la partie à modifier pendant le développement.

### `src/views/`

Contient les fonctions qui génèrent le HTML des différentes pages. Chaque fichier représente une partie claire du site :

- `home-view.js` : page d'accueil.
- `service-pages-view.js` : pages Couverture, Maçonnerie, Peinture.
- `blog-view.js` : liste des articles et page article.
- `about-view.js` : page À propos.
- `faq-view.js` : FAQ.
- `contact-view.js` : contact.
- `legal-view.js` : mentions légales.
- `layout-view.js` : header, footer, bouton flottant, modal de devis.
- `view-helpers.js` : fonctions utilitaires pour sécuriser et normaliser l'affichage.
- `site-view.js` : routeur de rendu côté frontend.

### `src/models/`

Contient les données et les fonctions de chargement.

- `content-model.js` charge le contenu depuis l'API ou depuis le JSON local.
- `media-model.js` importe les images/vidéos du dossier `src/images` et construit certaines listes automatiquement.

### `src/controllers/`

Contient les interactions utilisateur du site public.

- `site-controller.js` gère les animations, sliders, carrousels, menus, formulaires, modal devis, comparateurs avant/après, etc.

### `src/styles/`

Contient les styles découpés par zones :

- `base.css` : variables, reset, styles globaux.
- `layout.css` : header, footer, navigation.
- `home.css` : page d'accueil.
- `pages.css` : pages internes, blog, FAQ, contact, mentions.
- `forms.css` : formulaires, modal devis.
- `admin.css` : interface d'administration.
- `responsive.css` : adaptations mobile/tablette.

Le fichier `src/style.css` sert de point d'entrée CSS et importe les fichiers découpés.

### `api/`

Contient le backend PHP.

- `index.php` est le routeur principal de l'API.
- `bootstrap.php` initialise la configuration, la session, la connexion MySQL et les helpers.
- `config.php` contient les identifiants sensibles de production ou local.
- `config.example.php` sert de modèle.
- `install.php` sert à créer les tables et le compte admin lors de l'installation. Il doit être supprimé du serveur après installation.
- `.htaccess` redirige les appels API vers `index.php`.

### `dist/`

Contient la version compilée du site après `npm run build`. C'est ce dossier qui fournit les fichiers à envoyer sur Hostinger :

- fichiers `.html`
- dossier `assets/`

Le dossier `dist/` est généré automatiquement, donc on ne modifie pas son contenu à la main.

## 5. Architecture utilisée

Le projet suit une logique **MVC adaptée au frontend + API backend**.

Ce n'est pas un MVC classique monolithique comme Laravel ou Symfony, mais une architecture proche :

- **Models** : `src/models/` et les tables MySQL côté backend.
- **Views** : `src/views/`, responsables du rendu HTML.
- **Controllers** : `src/controllers/site-controller.js` pour le comportement frontend et `api/index.php` pour les routes backend.

La séparation est donc :

```txt
Données -> Models
Rendu visuel -> Views
Interactions -> Controllers
Persistance serveur -> API PHP + MySQL
```

Cette approche est cohérente avec un site Vite/Vanilla JS relié à une API PHP.

## 6. Fonctionnement du frontend

### Point d'entrée public

Le fichier `src/main.js` :

1. charge le contenu avec `loadContent()`;
2. transmet ce contenu à `renderSite()`;
3. affiche une erreur propre si le contenu ne peut pas être chargé.

### Chargement du contenu

Le site essaie de récupérer le contenu dynamique via l'API :

```txt
GET /api/settings
```

Si l'API répond, le site utilise les données enregistrées en base. Sinon, il peut s'appuyer sur le contenu statique prévu dans le projet.

### Rendu des pages

`site-view.js` décide quelle vue afficher selon la page courante :

- Accueil
- À propos
- FAQ
- Contact
- Couverture
- Maçonnerie
- Peinture
- Blog
- Article de blog
- Mentions légales

Chaque vue retourne du HTML sous forme de template string. Cela permet d'avoir un site dynamique tout en restant léger, sans framework lourd.

### Interactions

`site-controller.js` ajoute les comportements :

- animations au scroll;
- header responsive;
- menu mobile;
- carrousel de galerie;
- rail de services;
- effets hover sur cartes;
- comparateur avant/après;
- modal demande de devis;
- envoi du formulaire devis vers `/api/quotes`;
- envoi du formulaire contact vers `/api/contact`.

## 7. Fonctionnement de l'admin

L'admin est chargé par `src/admin.js`.

Il permet :

- de se connecter avec un compte admin;
- de modifier les textes du site;
- de modifier les informations générales;
- de gérer les services;
- de gérer la galerie;
- de gérer certaines images/vidéos;
- de gérer les articles de blog;
- de voir les demandes de devis;
- d'uploader des images et vidéos.

L'admin dialogue avec l'API PHP :

```txt
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
GET    /api/admin/posts
POST   /api/admin/posts
PUT    /api/admin/posts/{id}
DELETE /api/admin/posts/{id}
GET    /api/admin/quotes
PATCH  /api/admin/quotes/{id}
PUT    /api/admin/settings
POST   /api/admin/uploads
```

Les modifications faites dans l'admin sont enregistrées côté serveur. Une fois sauvegardées, elles sont visibles sur le site public parce que le site recharge le contenu depuis `/api/settings`.

## 8. Fonctionnement du backend PHP

### `api/bootstrap.php`

Ce fichier initialise les fonctions communes :

- chargement de `config.php`;
- démarrage sécurisé de session;
- connexion MySQL via PDO;
- réponses JSON;
- lecture JSON des requêtes;
- validation des champs obligatoires;
- validation email;
- chargement du contenu par défaut;
- fusion entre contenu par défaut et contenu sauvegardé;
- génération de slugs;
- envoi d'emails.

### `api/index.php`

Ce fichier sert de routeur API. Il lit :

- la méthode HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`);
- le chemin demandé (`/settings`, `/quotes`, `/admin/posts`, etc.).

Ensuite il exécute la logique correspondante.

Il gère notamment :

- santé API/MySQL avec `/health`;
- récupération des réglages publics;
- sauvegarde des réglages admin;
- login/logout admin;
- CRUD blog;
- réception des demandes de devis;
- réception des messages de contact;
- upload de médias;
- consultation des demandes de devis en admin.

### Sécurité backend

Le backend utilise plusieurs protections :

- requêtes préparées PDO;
- hash de mot de passe avec `password_hash` / `password_verify`;
- sessions PHP avec cookie `httponly`;
- accès admin protégé par `require_admin()`;
- validation des champs obligatoires;
- validation email;
- limitation de taille des uploads;
- restriction des types MIME image/vidéo;
- restriction des extensions autorisées.

## 9. Base de données

La base MySQL sert à stocker les données dynamiques.

Les tables principales sont :

- `users` : comptes administrateurs.
- `site_settings` : contenu modifiable du site.
- `posts` : articles de blog.
- `quotes` : demandes de devis.
- `contacts` : messages envoyés via la page contact.

Le contenu initial vient de `site-content.json`, puis l'admin peut écraser/modifier ce contenu en base.

## 10. Gestion des images et vidéos

Il existe deux types de médias :

### Médias intégrés au build

Ils sont dans `src/images/` et sont traités par Vite. Ils deviennent des fichiers optimisés dans `dist/assets/`.

Exemples :

- logo;
- photos de galerie;
- images de services;
- images avant/après;
- vidéos internes;
- partenaires.

### Médias uploadés par l'admin

Ils sont envoyés via :

```txt
POST /api/admin/uploads
```

Ils sont stockés dans :

```txt
uploads/
```

Le chemin du fichier est ensuite enregistré en base ou dans le contenu du site.

Cela permet au client de remplacer ou ajouter des images sans coder.

## 11. Build et déploiement

### En développement

Frontend :

```bash
npm run dev
```

Backend local PHP :

```bash
npm run dev:api
```

Vite proxy les appels `/api` et `/uploads` vers PHP local grâce à `vite.config.js`.

### En production

Build :

```bash
npm run build
```

À envoyer sur Hostinger :

- les fichiers `.html` générés dans `dist/`;
- le dossier `dist/assets/`;
- le dossier `api/`;
- le dossier `uploads/`;
- `site-content.json` si nécessaire au contenu de base.

À ne pas oublier :

- `api/config.php` doit exister sur Hostinger avec les bons identifiants MySQL.
- `api/install.php` doit être supprimé après installation.
- `api/config.example.php` ne doit pas rester exposé en production.

## 12. Organisation du code

Le code est organisé pour rester lisible :

- les vues sont séparées par page;
- les styles sont séparés par zone;
- les données médias sont centralisées;
- les interactions sont regroupées dans un contrôleur;
- l'admin est isolé dans son propre fichier;
- le backend a un routeur unique et des helpers communs.

Le projet n'utilise pas de framework JavaScript lourd. C'est volontaire : le site reste plus simple à héberger sur Hostinger, plus léger, et compatible avec un backend PHP/MySQL.

## 13. Limites et points à surveiller

Le projet est fonctionnel, mais quelques points restent importants pour la maintenance :

- `src/admin.js` reste un fichier assez gros, car l'admin contient beaucoup de formulaires dynamiques.
- `src/controllers/site-controller.js` contient beaucoup d'interactions visuelles, donc il pourrait encore être découpé plus tard si le projet grossit.
- `api/index.php` est un routeur simple. Pour un très gros projet, on pourrait le découper en contrôleurs PHP séparés.
- Les secrets doivent rester uniquement dans `api/config.php` et ne jamais être partagés publiquement.
- Après chaque changement frontend, il faut refaire `npm run build` et uploader les nouveaux `.html` + `assets/`.

## 14. Conclusion

Le projet est un vrai site full stack adapté à l'hébergement Hostinger actuel :

- frontend moderne avec Vite;
- rendu dynamique par vues JavaScript;
- backend PHP compatible mutualisé;
- base MySQL;
- espace admin connecté;
- gestion des articles;
- gestion des demandes de devis;
- upload de médias;
- contenu modifiable sans coder.

L'architecture est claire et maintenable pour un projet vitrine avancé. Elle n'est pas un MVC académique strict, mais elle suit une séparation propre entre modèles, vues, contrôleurs, API et base de données.


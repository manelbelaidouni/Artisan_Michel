# Guide final de deploiement Hostinger PHP/MySQL

Ce projet est prevu pour une offre Hostinger compatible PHP/MySQL. Il ne depend pas de Node.js en production. Node/Vite sert uniquement en local pour developper et generer le dossier `dist/`.

## 1. Preparer la base MySQL

Dans hPanel Hostinger :

1. Ouvrir `Websites`.
2. Cliquer sur `Dashboard` / `Gerer` pour le site concerne.
3. Aller dans `Databases` / `MySQL Databases`.
4. Creer une base MySQL si elle n'existe pas deja.
5. Noter les informations suivantes :
   - nom de la base,
   - utilisateur MySQL,
   - mot de passe MySQL,
   - hote MySQL.

## 2. Configurer l'API PHP

Dans le projet local :

1. Copier `api/config.example.php`.
2. Renommer la copie en `api/config.php`.
3. Remplir les valeurs :

```php
define('DB_HOST', '...');
define('DB_NAME', '...');
define('DB_USER', '...');
define('DB_PASS', '...');

define('ADMIN_EMAIL', '...');
define('ADMIN_PASSWORD', '...');
define('INSTALL_TOKEN', '...');

define('MAIL_TO', 'artisanmichelrenove@gmail.com');
define('MAIL_FROM', 'no-reply@votre-domaine.fr');
define('API_DEBUG', false);
```

Important : `api/config.php` contient des secrets. Il est ignore par Git et ne doit pas etre partage publiquement.

## 3. Construire le frontend

En local :

```bash
npm install
npm run build
```

Le build final est genere dans `dist/`.

## 4. Uploader les fichiers

Dans `public_html`, envoyer :

- tout le contenu de `dist/`,
- le dossier `api/`,
- le fichier `api/config.php`,
- un dossier `uploads/` a la racine de `public_html`.

Structure attendue :

```text
public_html/
  index.html
  a-propos.html
  couverture.html
  maconnerie.html
  peinture.html
  blog.html
  contact.html
  mentions-legales.html
  admin.html
  site-content.json
  assets/
  api/
    .htaccess
    bootstrap.php
    config.php
    index.php
    install.php
  uploads/
```

## 5. Installer les tables MySQL

Ouvrir dans le navigateur :

```text
https://votre-domaine.fr/api/install.php?token=VOTRE_INSTALL_TOKEN
```

Resultat attendu :

```json
{"message":"Installation PHP/MySQL terminee."}
```

Apres installation, supprimer `api/install.php` du serveur. C'est important.

## 6. Tester l'API PHP/MySQL sur Hostinger

Tester d'abord la connexion MySQL :

```text
https://votre-domaine.fr/api/health
```

Resultat attendu :

```json
{"status":"ok","database":"connected"}
```

Tester ensuite :

1. `https://votre-domaine.fr/api/settings`
2. `https://votre-domaine.fr/admin.html`
3. Connexion admin avec les identifiants de `api/config.php`.
4. Envoi d'une demande de devis depuis le site public.
5. Verification de la demande dans l'admin.
6. Envoi d'un message depuis la page contact.
7. Creation ou modification d'un article de blog.
8. Upload d'une image depuis l'admin.

## 7. Emails

Les formulaires utilisent `mail()` cote PHP.

Si les emails n'arrivent pas :

1. Verifier que `MAIL_TO` est correct.
2. Mettre `MAIL_FROM` avec une adresse du domaine du site.
3. Regarder les spams.
4. Si Hostinger bloque ou limite `mail()`, passer plus tard a SMTP.

## 8. Securite avant mise en ligne

- Garder `API_DEBUG` a `false`.
- Changer `ADMIN_PASSWORD` avant installation.
- Utiliser un mot de passe fort.
- Supprimer `api/install.php` apres installation.
- Ne jamais uploader `api/config.php` ailleurs que sur le serveur.
- Sauvegarder regulierement la base MySQL et le dossier `uploads/`.

## 9. Mise a jour du site apres livraison

Pour modifier le code :

```bash
npm run build
```

Puis uploader le nouveau contenu de `dist/`. Ne pas supprimer `uploads/`, sinon les images ajoutees par l'admin seraient perdues.


# Checklist finale avant livraison

## Tests locaux effectues

- [x] Syntaxe PHP verifiee sur `api/bootstrap.php`.
- [x] Syntaxe PHP verifiee sur `api/index.php`.
- [x] Syntaxe PHP verifiee sur `api/install.php`.
- [x] Build Vite final a lancer avant upload.

## Tests a faire dans le navigateur local

- [X] Accueil : header visible, menu cliquable, hero, galerie, services.
- [X] Couverture : page chargee, boutons devis/appel, sections visibles.
- [X] Maconnerie : page chargee, avant/apres, videos, responsive.
- [X] Peinture : page chargee, peinture interieure/exterieure.
- [X] A propos : page chargee sans erreur.
- [X] FAQ : questions visibles et lisibles.
- [X] Blog : liste d'articles visible.
- [X] Article blog : bouton "Lire" ouvre un article complet.
- [X] Contact : formulaire contact + carte.
- [Xg] Mentions legales : page accessible.

## Tests formulaires

- [ ] Formulaire devis : champs obligatoires valides.
- [ ] Formulaire devis : POST vers `/api/quotes`.
- [ ] Formulaire contact : POST vers `/api/contact`.
- [ ] Message de succes visible apres envoi.
- [ ] Email recu ou comportement email verifie sur Hostinger.

## Tests admin

- [ ] `/admin.html` accessible uniquement par URL directe.
- [ ] Connexion admin OK.
- [ ] Logout admin OK.
- [ ] Modification d'un texte general.
- [ ] Modification d'un service.
- [ ] Upload d'une image.
- [ ] Creation d'un article blog.
- [ ] Suppression d'un article blog.
- [ ] Lecture des demandes de devis.
- [ ] Changement du statut d'une demande de devis.

## Tests Hostinger

- [ ] `api/config.php` cree avec les identifiants MySQL.
- [ ] `https://votre-domaine.fr/api/install.php?token=...` execute une seule fois.
- [ ] `api/install.php` supprime du serveur apres installation.
- [ ] `https://votre-domaine.fr/api/health` retourne `database: connected`.
- [ ] `API_DEBUG` vaut `false`.
- [ ] Dossier `uploads/` present et writable.

## Points non bloquants mais recommandes

- [ ] Compresser les images les plus lourdes.
- [ ] Compresser les videos.
- [ ] Completer les mentions legales avec les informations officielles exactes.
- [ ] Configurer une adresse `MAIL_FROM` liee au domaine.


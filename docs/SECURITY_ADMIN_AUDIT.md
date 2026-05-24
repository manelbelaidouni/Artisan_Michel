# Audit securite et administration

## Etat general

Le projet est pret pour une mise en ligne PHP/MySQL sur Hostinger, sous reserve de tester la connexion MySQL avec les vrais identifiants Hostinger.

## Points securises

- Les routes admin passent par `require_admin()`.
- L'authentification utilise `password_hash()` et `password_verify()`.
- La session admin utilise un cookie `HttpOnly`.
- Le cookie de session utilise `SameSite=Lax`.
- L'identifiant de session est regenere apres connexion.
- Les endpoints admin ne sont pas visibles depuis la navigation publique.
- Les requetes SQL utilisent PDO prepare statements.
- Les uploads demandent une session admin.
- Les uploads limitent la taille a 12 Mo.
- Les uploads acceptent uniquement images/videos.
- Les uploads utilisent un nom de fichier randomise.
- Les erreurs serveur ne renvoient pas le detail technique si `API_DEBUG` vaut `false`.

## Points a faire absolument en production

- Utiliser HTTPS.
- Garder `API_DEBUG` a `false`.
- Mettre un mot de passe admin fort.
- Supprimer `api/install.php` apres installation.
- Ne jamais versionner `api/config.php`.
- Sauvegarder la base MySQL et le dossier `uploads/`.

## Points a surveiller

- L'envoi email utilise `mail()`. Si Hostinger limite cette fonction, il faudra passer a SMTP.
- Les images et videos sont lourdes. Une optimisation media peut ameliorer le score performance.
- L'admin est volontairement simple. Pour plusieurs administrateurs, il faudra ajouter une gestion avancee des roles.

## Test MySQL local

Sur cette machine, le test MySQL local complet n'est pas possible actuellement :

- `mysql` n'est pas installe dans le terminal.
- l'extension PHP `pdo_mysql` n'est pas active.
- `api/config.php` n'existe pas encore avec de vrais identifiants.

Le vrai test MySQL doit donc etre fait sur Hostinger avec :

```text
https://votre-domaine.fr/api/health
```


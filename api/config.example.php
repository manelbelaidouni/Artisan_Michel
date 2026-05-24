<?php

// Copiez ce fichier en config.php sur Hostinger, puis remplacez les valeurs.

define('DB_HOST', 'localhost');
define('DB_NAME', 'nom_de_la_base');
define('DB_USER', 'utilisateur_mysql');
define('DB_PASS', 'mot_de_passe_mysql');

define('ADMIN_EMAIL', 'admin@artisan-michel-renovation.fr');
define('ADMIN_PASSWORD', 'ChangeMe123!');

// Changez cette valeur avant d'executer /api/install.php?token=...
define('INSTALL_TOKEN', 'change-me-install-token');

define('MAIL_TO', 'artisanmichelrenove@gmail.com');
define('MAIL_FROM', 'no-reply@votre-domaine.fr');

// Laissez false en production. Passez a true seulement pour debug local.
define('API_DEBUG', false);

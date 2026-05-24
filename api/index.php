<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = preg_replace('#^.*?/api#', '', $path);
$path = '/' . trim((string) $path, '/');

if ($method === 'OPTIONS') {
    json_response([]);
}

try {
    if ($path === '/health' && $method === 'GET') {
        db()->query('SELECT 1');
        json_response([
            'status' => 'ok',
            'database' => 'connected',
        ]);
    }

    if ($path === '/settings' && $method === 'GET') {
        $stmt = db()->prepare("SELECT value FROM site_settings WHERE `key` = 'site_content' LIMIT 1");
        $stmt->execute();
        $row = $stmt->fetch();
        $saved = $row ? json_decode($row['value'], true) : null;
        json_response(['content' => merge_content(default_content(), $saved)]);
    }

    if ($path === '/admin/settings' && $method === 'PUT') {
        require_admin();
        $content = json_input();
        $stmt = db()->prepare("
            INSERT INTO site_settings (`key`, `value`)
            VALUES ('site_content', ?)
            ON DUPLICATE KEY UPDATE `value` = VALUES(`value`), updated_at = CURRENT_TIMESTAMP
        ");
        $stmt->execute([json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
        json_response(['content' => $content]);
    }

    if ($path === '/auth/login' && $method === 'POST') {
        $payload = json_input();
        $stmt = db()->prepare('SELECT * FROM users WHERE email = ? LIMIT 1');
        $stmt->execute([$payload['email'] ?? '']);
        $user = $stmt->fetch();

        if (!$user || !password_verify((string) ($payload['password'] ?? ''), $user['password_hash'])) {
            json_response(['message' => 'Identifiants invalides.'], 401);
        }

        session_regenerate_id(true);
        $_SESSION['admin_user'] = [
            'id' => (int) $user['id'],
            'email' => $user['email'],
            'role' => $user['role'],
        ];

        json_response(['user' => $_SESSION['admin_user']]);
    }

    if ($path === '/auth/logout' && $method === 'POST') {
        destroy_admin_session();
        http_response_code(204);
        exit;
    }

    if ($path === '/auth/me' && $method === 'GET') {
        require_admin();
        json_response(['user' => $_SESSION['admin_user']]);
    }

    if ($path === '/public/posts' && $method === 'GET') {
        seed_posts_from_content();
        $posts = db()->query("SELECT * FROM posts WHERE status = 'published' ORDER BY COALESCE(published_at, created_at) DESC")->fetchAll();
        json_response(['posts' => $posts]);
    }

    if ($path === '/admin/posts' && $method === 'GET') {
        require_admin();
        seed_posts_from_content();
        $posts = db()->query('SELECT * FROM posts ORDER BY created_at DESC')->fetchAll();
        json_response(['posts' => $posts]);
    }

    if ($path === '/admin/posts' && $method === 'POST') {
        require_admin();
        $payload = json_input();
        $slug = trim((string) ($payload['slug'] ?? '')) ?: slugify((string) ($payload['title'] ?? 'article'));
        $status = $payload['status'] ?? 'draft';
        $stmt = db()->prepare('
            INSERT INTO posts (title, slug, excerpt, content, cover_image, status, published_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([
            $payload['title'] ?? 'Nouvel article',
            $slug,
            $payload['excerpt'] ?? '',
            $payload['content'] ?? '',
            $payload['coverImage'] ?? '',
            $status,
            $status === 'published' ? date('Y-m-d H:i:s') : null,
        ]);
        json_response(['post' => find_post((int) db()->lastInsertId())], 201);
    }

    if (preg_match('#^/admin/posts/(\d+)$#', $path, $matches) && $method === 'PUT') {
        require_admin();
        $id = (int) $matches[1];
        $current = find_post($id);
        if (!$current) {
            json_response(['message' => 'Article introuvable.'], 404);
        }

        $payload = json_input();
        $status = $payload['status'] ?? $current['status'];
        $publishedAt = $status === 'published'
            ? ($current['published_at'] ?: date('Y-m-d H:i:s'))
            : null;

        $stmt = db()->prepare('
            UPDATE posts
            SET title = ?, slug = ?, excerpt = ?, content = ?, cover_image = ?, status = ?, published_at = ?
            WHERE id = ?
        ');
        $stmt->execute([
            $payload['title'] ?? $current['title'],
            trim((string) ($payload['slug'] ?? '')) ?: $current['slug'],
            $payload['excerpt'] ?? $current['excerpt'],
            $payload['content'] ?? $current['content'],
            $payload['coverImage'] ?? $current['cover_image'],
            $status,
            $publishedAt,
            $id,
        ]);

        json_response(['post' => find_post($id)]);
    }

    if (preg_match('#^/admin/posts/(\d+)$#', $path, $matches) && $method === 'DELETE') {
        require_admin();
        $stmt = db()->prepare('DELETE FROM posts WHERE id = ?');
        $stmt->execute([(int) $matches[1]]);
        http_response_code(204);
        exit;
    }

    if ($path === '/quotes' && $method === 'POST') {
        $payload = json_input();
        $lastName = required_text($payload, 'lastName', 190);
        $firstName = required_text($payload, 'firstName', 190);
        $email = required_email($payload, 'email');
        $phone = required_text($payload, 'phone', 80);
        $service = required_text($payload, 'service', 190);
        $address = required_text($payload, 'address', 2000);
        $messageText = optional_text($payload, 'message', 5000);

        $stmt = db()->prepare('
            INSERT INTO quotes (last_name, first_name, email, phone, service, address, message)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ');
        $stmt->execute([
            $lastName,
            $firstName,
            $email,
            $phone,
            $service,
            $address,
            $messageText,
        ]);

        $quote = find_quote((int) db()->lastInsertId());
        $emailSent = send_plain_email(
            'Nouvelle demande de devis',
            quote_email_body($quote),
        );

        json_response(['quote' => $quote, 'emailSent' => $emailSent], 201);
    }

    if ($path === '/admin/quotes' && $method === 'GET') {
        require_admin();
        $quotes = db()->query('SELECT * FROM quotes ORDER BY created_at DESC')->fetchAll();
        json_response(['quotes' => $quotes]);
    }

    if (preg_match('#^/admin/quotes/(\d+)$#', $path, $matches) && $method === 'PATCH') {
        require_admin();
        $payload = json_input();
        $stmt = db()->prepare('UPDATE quotes SET status = ? WHERE id = ?');
        $stmt->execute([$payload['status'] ?? 'reviewed', (int) $matches[1]]);
        json_response(['quote' => find_quote((int) $matches[1])]);
    }

    if ($path === '/contact' && $method === 'POST') {
        $payload = json_input();
        $name = required_text($payload, 'name', 190);
        $email = required_email($payload, 'email');
        $phone = optional_text($payload, 'phone', 80);
        $subject = required_text($payload, 'subject', 190);
        $messageText = required_text($payload, 'message', 5000);

        $stmt = db()->prepare('
            INSERT INTO contacts (name, email, phone, subject, message)
            VALUES (?, ?, ?, ?, ?)
        ');
        $stmt->execute([
            $name,
            $email,
            $phone,
            $subject,
            $messageText,
        ]);

        $message = find_contact((int) db()->lastInsertId());
        $emailSent = send_plain_email(
            'Nouveau message contact - ' . $message['subject'],
            contact_email_body($message),
        );

        json_response(['message' => $message, 'emailSent' => $emailSent], 201);
    }

    if ($path === '/admin/uploads' && $method === 'POST') {
        require_admin();
        if (empty($_FILES['file'])) {
            json_response(['message' => 'Aucun fichier reçu.'], 400);
        }

        $file = $_FILES['file'];
        if ($file['error'] !== UPLOAD_ERR_OK) {
            json_response(['message' => 'Upload impossible.'], 400);
        }

        if ($file['size'] > 12 * 1024 * 1024) {
            json_response(['message' => 'Fichier trop lourd.'], 400);
        }

        $mime = mime_content_type($file['tmp_name']) ?: '';
        if (!preg_match('#^(image|video)/#', $mime)) {
            json_response(['message' => 'Seules les images et vidéos sont acceptées.'], 400);
        }

        $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'mp4', 'webm', 'mov'];
        $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($extension, $allowedExtensions, true)) {
            json_response(['message' => 'Extension de fichier non autorisée.'], 400);
        }

        $uploadDir = dirname(__DIR__) . '/uploads';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        $basename = slugify(pathinfo($file['name'], PATHINFO_FILENAME)) ?: 'media';
        $filename = time() . '-' . bin2hex(random_bytes(8)) . '-' . $basename . '.' . $extension;

        if (!move_uploaded_file($file['tmp_name'], $uploadDir . '/' . $filename)) {
            json_response(['message' => 'Impossible d’enregistrer le fichier.'], 500);
        }

        json_response(['path' => '/uploads/' . $filename], 201);
    }

    json_response(['message' => 'Route API introuvable.'], 404);
} catch (Throwable $error) {
    error_log($error->getMessage());
    $payload = ['message' => 'Erreur serveur.'];

    if (defined('API_DEBUG') && API_DEBUG) {
        $payload['detail'] = $error->getMessage();
    }

    json_response($payload, 500);
}

function find_post(int $id): ?array
{
    $stmt = db()->prepare('SELECT * FROM posts WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $post = $stmt->fetch();
    return $post ?: null;
}

function find_quote(int $id): ?array
{
    $stmt = db()->prepare('SELECT * FROM quotes WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $quote = $stmt->fetch();
    return $quote ?: null;
}

function find_contact(int $id): ?array
{
    $stmt = db()->prepare('SELECT * FROM contacts WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $message = $stmt->fetch();
    return $message ?: null;
}

function seed_posts_from_content(): void
{
    $content = default_content();
    $articles = $content['blog'] ?? [];
    if (!is_array($articles)) {
        return;
    }

    $insert = db()->prepare('
        INSERT IGNORE INTO posts (title, slug, excerpt, content, cover_image, status, published_at)
        VALUES (?, ?, ?, ?, ?, "published", ?)
    ');

    foreach ($articles as $article) {
        if (empty($article['title'])) {
            continue;
        }

        $body = '';
        if (!empty($article['sections']) && is_array($article['sections'])) {
            $parts = [];
            foreach ($article['sections'] as $section) {
                $parts[] = trim(($section['heading'] ?? '') . "\n\n" . ($section['text'] ?? ''));
            }
            $body = implode("\n\n", array_filter($parts));
        } else {
            $body = $article['content'] ?? '';
        }

        $insert->execute([
            $article['title'],
            $article['slug'] ?? slugify($article['title']),
            $article['excerpt'] ?? '',
            $body,
            $article['coverImage'] ?? '',
            date('Y-m-d H:i:s'),
        ]);
    }
}

function quote_email_body(array $quote): string
{
    return implode("\n", [
        'Nouvelle demande de devis',
        '',
        'Nom : ' . $quote['first_name'] . ' ' . $quote['last_name'],
        'Email : ' . $quote['email'],
        'Téléphone : ' . $quote['phone'],
        'Prestation : ' . $quote['service'],
        'Adresse : ' . $quote['address'],
        '',
        'Message :',
        $quote['message'] ?: 'Non renseigné',
    ]);
}

function contact_email_body(array $message): string
{
    return implode("\n", [
        'Nouveau message contact',
        '',
        'Nom : ' . $message['name'],
        'Email : ' . $message['email'],
        'Téléphone : ' . ($message['phone'] ?: 'Non renseigné'),
        'Sujet : ' . $message['subject'],
        '',
        $message['message'],
    ]);
}

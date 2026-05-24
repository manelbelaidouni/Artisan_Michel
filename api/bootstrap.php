<?php

declare(strict_types=1);

if (!file_exists(__DIR__ . '/config.php')) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['message' => 'Configuration PHP manquante. Copiez api/config.example.php en api/config.php.']);
    exit;
}

require_once __DIR__ . '/config.php';

ini_set('session.use_strict_mode', '1');
session_name('artisan_admin_session');
session_start([
    'cookie_httponly' => true,
    'cookie_samesite' => 'Lax',
    'cookie_secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
]);

function db(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
    $pdo = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    return $pdo;
}

function json_response(array $payload = [], int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function json_input(): array
{
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }

    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function require_admin(): void
{
    if (empty($_SESSION['admin_user'])) {
        json_response(['message' => 'Authentification requise.'], 401);
    }
}

function destroy_admin_session(): void
{
    $_SESSION = [];

    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires' => time() - 42000,
            'path' => $params['path'] ?: '/',
            'domain' => $params['domain'] ?: '',
            'secure' => (bool) $params['secure'],
            'httponly' => (bool) $params['httponly'],
            'samesite' => $params['samesite'] ?: 'Lax',
        ]);
    }

    session_destroy();
}

function required_text(array $payload, string $field, int $maxLength = 5000): string
{
    $value = trim((string) ($payload[$field] ?? ''));

    if ($value === '') {
        json_response(['message' => 'Merci de remplir les champs obligatoires.'], 400);
    }

    return substr($value, 0, $maxLength);
}

function optional_text(array $payload, string $field, int $maxLength = 5000): string
{
    return substr(trim((string) ($payload[$field] ?? '')), 0, $maxLength);
}

function required_email(array $payload, string $field): string
{
    $email = required_text($payload, $field, 190);

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        json_response(['message' => 'Adresse email invalide.'], 400);
    }

    return $email;
}

function default_content_path(): ?string
{
    $paths = [
        __DIR__ . '/../site-content.json',
        __DIR__ . '/../public/site-content.json',
    ];

    foreach ($paths as $path) {
        if (file_exists($path)) {
            return $path;
        }
    }

    return null;
}

function default_content(): array
{
    $path = default_content_path();
    if (!$path) {
        return [];
    }

    $content = json_decode(file_get_contents($path), true);
    return is_array($content) ? $content : [];
}

function merge_content($default, $saved)
{
    if (is_array($default) && array_is_list($default)) {
        return is_array($saved) ? $saved : $default;
    }

    if (is_array($default)) {
        $merged = $default;
        if (is_array($saved)) {
            foreach ($saved as $key => $value) {
                $merged[$key] = merge_content($default[$key] ?? null, $value);
            }
        }
        return $merged;
    }

    return $saved ?? $default;
}

function slugify(string $value): string
{
    $value = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $value);
    $value = strtolower((string) $value);
    $value = preg_replace('/[^a-z0-9]+/', '-', $value);
    return trim((string) $value, '-');
}

function send_plain_email(string $subject, string $body): bool
{
    $safeSubject = preg_replace('/[\r\n]+/', ' ', trim($subject));
    $headers = [
        'From: ' . MAIL_FROM,
        'Reply-To: ' . MAIL_TO,
        'Content-Type: text/plain; charset=UTF-8',
    ];

    return mail(MAIL_TO, (string) $safeSubject, $body, implode("\r\n", $headers));
}

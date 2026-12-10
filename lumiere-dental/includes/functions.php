<?php
declare(strict_types=1);

/**
 * Escape HTML safely for output encoding.
 */
function e(?string $value): string
{
    return htmlspecialchars((string)($value ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * Generate or retrieve per-session CSRF token.
 */
function csrf_token(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * Verify submitted CSRF token in constant time.
 */
function verify_csrf_token(?string $token): bool
{
    if (empty($_SESSION['csrf_token']) || !is_string($token)) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

/**
 * Trim and normalize plain-text form input.
 */
function clean_input(?string $value, int $maxLength = 500): string
{
    $cleaned = trim((string)($value ?? ''));
    $cleaned = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $cleaned) ?? '';
    if (mb_strlen($cleaned) > $maxLength) {
        $cleaned = mb_substr($cleaned, 0, $maxLength);
    }
    return $cleaned;
}

/**
 * Validate phone format (7 to 16 digits, optional leading +, spaces, hyphens, parentheses).
 */
function is_valid_phone(string $phone): bool
{
    if (!preg_match('/^\+?[\d\s\-\(\)]{7,22}$/', $phone)) {
        return false;
    }
    $digits = preg_replace('/\D/', '', $phone) ?? '';
    $len = strlen($digits);
    return $len >= 7 && $len <= 15;
}

/**
 * Validate email format.
 */
function is_valid_email(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false && mb_strlen($email) <= 160;
}

/**
 * Validate YYYY-MM-DD date and prevent past dates.
 */
function is_valid_future_date(string $dateStr): bool
{
    $dt = DateTimeImmutable::createFromFormat('Y-m-d', $dateStr);
    if (!$dt || $dt->format('Y-m-d') !== $dateStr) {
        return false;
    }
    $today = new DateTimeImmutable('today');
    return $dt >= $today;
}

/**
 * Basic spam protection: honeypot check + minimum render dwell + session rate limit.
 */
function check_form_spam_protection(array $post, string $formKey): ?string
{
    // 1. Honeypot field must remain blank
    if (!empty($post['website_url'])) {
        return 'Your submission could not be verified. Please try again.';
    }

    // 2. Minimum 2 seconds elapsed since form render
    $renderedAt = isset($post['_form_ts']) ? (int)$post['_form_ts'] : 0;
    if ($renderedAt > 0 && (time() - $renderedAt) < 2) {
        return 'Please take a moment to review your details before submitting.';
    }

    // 3. Simple per-session rate limiter (max 5 submissions per 10 minutes)
    $window = 600;
    $now = time();
    $history = $_SESSION['form_rate_' . $formKey] ?? [];
    $history = array_values(array_filter($history, static fn(int $ts): bool => ($now - $ts) < $window));
    if (count($history) >= 5) {
        return 'Too many submissions in a short period. Please wait a few minutes and try again.';
    }
    $_SESSION['form_rate_' . $formKey] = $history;

    return null;
}

/**
 * Record successful submission timestamp for rate limiting.
 */
function record_form_submission(string $formKey): void
{
    $history = $_SESSION['form_rate_' . $formKey] ?? [];
    $history[] = time();
    $_SESSION['form_rate_' . $formKey] = $history;
}

/**
 * Resolve best-effort client IP for audit column.
 */
function get_client_ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    return mb_substr($ip, 0, 45);
}

/**
 * Helper to return active class on matching nav item.
 */
function nav_active(string $currentPage, string $targetPage): string
{
    return $currentPage === $targetPage ? ' is-active' : '';
}

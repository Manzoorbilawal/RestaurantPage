<?php
declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('html_errors', '0');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Allow: POST');

const INQUIRY_TO = 'info@retrohouse.dk';
const INQUIRY_FROM_NAME = 'Retro House';
const MAX_BODY_BYTES = 16384;
const MIN_FILL_SECONDS = 2;
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW = 600;

function respond(int $status, bool $ok): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok], JSON_UNESCAPED_UNICODE);
    exit;
}

function clean_text(string $value, int $max): string
{
    $value = trim($value);
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);
    $value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $value) ?? '';
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max);
    }
    return substr($value, 0, $max);
}

function field(array $data, string $key, int $max = 500): string
{
    $value = $data[$key] ?? '';
    if (is_int($value) || is_float($value)) {
        $value = (string) $value;
    }
    if (!is_string($value)) {
        return '';
    }
    return clean_text($value, $max);
}

function header_safe(string $value): bool
{
    return $value !== '' && !preg_match('/[\r\n]/', $value);
}

function phone_digits(string $phone): string
{
    $digits = preg_replace('/\D+/', '', $phone) ?? '';
    if (strpos($digits, '00') === 0) {
        $digits = substr($digits, 2);
    }
    if (strpos($digits, '45') === 0 && strlen($digits) === 10) {
        $digits = substr($digits, 2);
    }
    return $digits;
}

function request_origin_ok(): bool
{
    $allowed = [
        'https://retrohouse.dk',
        'https://www.retrohouse.dk',
    ];
    $origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
    if ($origin !== '') {
        return in_array($origin, $allowed, true);
    }
    $referer = trim((string) ($_SERVER['HTTP_REFERER'] ?? ''));
    if ($referer === '') {
        return false;
    }
    foreach ($allowed as $base) {
        if ($referer === $base || strpos($referer, $base . '/') === 0) {
            return true;
        }
    }
    return false;
}

function rate_limit_ok(): bool
{
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
    $file = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'retrohouse-inquiry-' . hash('sha256', $ip) . '.json';
    $now = time();
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true;
    }
    if (!flock($handle, LOCK_EX)) {
        fclose($handle);
        return true;
    }
    $raw = stream_get_contents($handle);
    $times = [];
    if (is_string($raw) && $raw !== '') {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            foreach ($decoded as $stamp) {
                if (is_int($stamp) && $stamp > $now - RATE_LIMIT_WINDOW) {
                    $times[] = $stamp;
                }
            }
        }
    }
    $allowed = count($times) < RATE_LIMIT_MAX;
    if ($allowed) {
        $times[] = $now;
    }
    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, json_encode($times));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

function load_mail_config(): array
{
    $config = [
        'smtp_host' => 'websmtp.simply.com',
        'smtp_port' => 587,
        'smtp_user' => '',
        'smtp_pass' => '',
    ];
    $file = __DIR__ . '/send-inquiry-config.php';
    if (!is_file($file)) {
        return $config;
    }
    $loaded = include $file;
    if (!is_array($loaded)) {
        return $config;
    }
    foreach (['smtp_host', 'smtp_user', 'smtp_pass'] as $key) {
        if (isset($loaded[$key]) && is_string($loaded[$key])) {
            $config[$key] = trim($loaded[$key]);
        }
    }
    if (isset($loaded['smtp_port']) && is_numeric($loaded['smtp_port'])) {
        $config['smtp_port'] = (int) $loaded['smtp_port'];
    }
    return $config;
}

function smtp_read($socket): string
{
    $data = '';
    while (!feof($socket)) {
        $line = fgets($socket, 515);
        if ($line === false) {
            break;
        }
        $data .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $data;
}

function smtp_expect($socket, string $command, array $okCodes): bool
{
    if ($command !== '' && fwrite($socket, $command . "\r\n") === false) {
        return false;
    }
    $response = smtp_read($socket);
    $code = (int) substr($response, 0, 3);
    return in_array($code, $okCodes, true);
}

function send_smtp(array $config, string $from, string $to, string $replyTo, string $subject, string $body): bool
{
    $host = $config['smtp_host'];
    $port = $config['smtp_port'] > 0 ? $config['smtp_port'] : 587;
    $socket = @stream_socket_client('tcp://' . $host . ':' . $port, $errno, $errstr, 20, STREAM_CLIENT_CONNECT);
    if ($socket === false) {
        return false;
    }
    stream_set_timeout($socket, 20);

    $ok = smtp_expect($socket, '', [220])
        && smtp_expect($socket, 'EHLO retrohouse.dk', [250])
        && smtp_expect($socket, 'STARTTLS', [220]);
    if ($ok) {
        $crypto = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        $ok = $crypto === true
            && smtp_expect($socket, 'EHLO retrohouse.dk', [250])
            && smtp_expect($socket, 'AUTH LOGIN', [334])
            && smtp_expect($socket, base64_encode($config['smtp_user']), [334])
            && smtp_expect($socket, base64_encode($config['smtp_pass']), [235])
            && smtp_expect($socket, 'MAIL FROM:<' . $from . '>', [250])
            && smtp_expect($socket, 'RCPT TO:<' . $to . '>', [250, 251])
            && smtp_expect($socket, 'DATA', [354]);
    }
    if ($ok) {
        $headers = [
            'Date: ' . date('r'),
            'From: ' . INQUIRY_FROM_NAME . ' <' . $from . '>',
            'To: <' . $to . '>',
            'Reply-To: ' . $replyTo,
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: 8bit',
        ];
        $message = implode("\r\n", $headers) . "\r\n\r\n" . str_replace(["\r\n", "\r"], "\n", $body);
        $message = str_replace("\n", "\r\n", $message);
        $message = preg_replace('/^\./m', '..', $message) ?? $message;
        $ok = fwrite($socket, $message . "\r\n.\r\n") !== false && smtp_expect($socket, '', [250]);
    }
    smtp_expect($socket, 'QUIT', [221, 250]);
    fclose($socket);
    return $ok;
}

function send_mail_fallback(string $from, string $to, string $replyTo, string $subject, string $body): bool
{
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . INQUIRY_FROM_NAME . ' <' . $from . '>',
        'Reply-To: ' . $replyTo,
        'X-Mailer: retrohouse.dk',
    ];
    return @mail($to, $encodedSubject, $body, implode("\r\n", $headers), '-f' . $from);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false);
}

if (!request_origin_ok()) {
    respond(403, false);
}

if (!rate_limit_ok()) {
    respond(429, false);
}

$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? $_SERVER['HTTP_CONTENT_TYPE'] ?? ''));
if (strpos($contentType, 'application/json') === false) {
    respond(415, false);
}

$length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > MAX_BODY_BYTES) {
    respond(413, false);
}

$raw = file_get_contents('php://input') ?: '';
if (strlen($raw) > MAX_BODY_BYTES) {
    respond(413, false);
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    respond(400, false);
}

if (field($data, 'website', 80) !== '') {
    respond(200, true);
}

$started = $data['started'] ?? 0;
if (!is_int($started) && !(is_string($started) && ctype_digit($started))) {
    respond(422, false);
}
$started = (int) $started;
if ($started <= 0 || (time() - $started) < MIN_FILL_SECONDS || (time() - $started) > 86400) {
    respond(422, false);
}

$form = field($data, 'formular', 40);
$name = field($data, 'navn', 120);
$phone = field($data, 'telefon', 40);
$email = field($data, 'email', 120);
$message = field($data, 'menu', 1000);
$notes = field($data, 'bemaerkninger', 1000);
$company = field($data, 'firma', 160);
$type = field($data, 'type', 120);
$people = field($data, 'personer', 8);
$date = field($data, 'dato', 20);
$time = field($data, 'tid', 10);
$fromTime = field($data, 'fra', 10);
$toTime = field($data, 'til', 10);
$delivery = field($data, 'lev', 20);
$address = field($data, 'adresse', 160);
$city = field($data, 'by', 80);
$tag = field($data, 'tag', 40);

$digits = phone_digits($phone);
if (
    $name === '' ||
    strlen($name) < 2 ||
    $phone === '' ||
    strlen($digits) < 8 ||
    strlen($digits) > 15 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    !header_safe($email)
) {
    respond(422, false);
}

$lines = [
    'Formular' => $form,
    'Navn' => $name,
    'Telefon' => $phone,
    'E-mail' => $email,
];

if ($form === 'Arrangement') {
    if ($type === '' || $people === '' || $date === '' || $time === '' || !in_array($delivery, ['Afhentning', 'Levering'], true)) {
        respond(422, false);
    }
    if (!ctype_digit($people) || (int) $people < 1) {
        respond(422, false);
    }
    if ($delivery === 'Levering' && ($address === '' || $city === '')) {
        respond(422, false);
    }
    $lines['Firma og CVR'] = $company;
    $lines['Type'] = $type;
    $lines['Antal personer'] = $people;
    $lines['Dato'] = $date;
    $lines['Tidspunkt'] = $time;
    $lines['Afhentning eller levering'] = $delivery;
    $lines['Leveringsadresse'] = $address;
    $lines['Postnr. og by'] = $city;
    $lines['Menu'] = $message;
} elseif ($form === 'Bordbestilling') {
    if ($people === '' || $date === '' || $fromTime === '' || $toTime === '') {
        respond(422, false);
    }
    if (!ctype_digit($people) || (int) $people < 1) {
        respond(422, false);
    }
    $lines['Antal personer'] = $people;
    $lines['Dato'] = $date;
    $lines['Fra'] = $fromTime;
    $lines['Til'] = $toTime;
    $lines['Bemærkninger'] = $notes;
} else {
    respond(422, false);
}

if ($tag !== '') {
    $lines['Tag'] = $tag;
}

$bodyLines = ['Ny henvendelse fra retrohouse.dk', ''];
foreach ($lines as $label => $value) {
    if ($value === '') {
        continue;
    }
    $bodyLines[] = $label . ': ' . $value;
}
$body = implode("\n", $bodyLines) . "\n";
$subject = $form . ' – Retro House';

$config = load_mail_config();
$from = INQUIRY_TO;
if ($config['smtp_user'] !== '' && filter_var($config['smtp_user'], FILTER_VALIDATE_EMAIL) && header_safe($config['smtp_user'])) {
    $from = $config['smtp_user'];
}

if ($config['smtp_user'] !== '' && $config['smtp_pass'] !== '') {
    $sent = send_smtp($config, $from, INQUIRY_TO, $email, $subject, $body);
} else {
    $sent = send_mail_fallback($from, INQUIRY_TO, $email, $subject, $body);
}

respond($sent ? 200 : 500, $sent);

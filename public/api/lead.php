<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

require_once __DIR__ . '/../vendor/phpmailer/src/Exception.php';
require_once __DIR__ . '/../vendor/phpmailer/src/SMTP.php';
require_once __DIR__ . '/../vendor/phpmailer/src/PHPMailer.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['success' => false, 'error' => 'Use POST to submit an enquiry.']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$referer = $_SERVER['HTTP_REFERER'] ?? '';
$requestHost = parse_url('//' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);

$sourceHeader = $origin !== '' ? $origin : $referer;
$sourceHost = $sourceHeader !== '' ? parse_url($sourceHeader, PHP_URL_HOST) : null;
if (!is_string($sourceHost) || !is_string($requestHost) ||
    strtolower($sourceHost) !== strtolower($requestHost)) {
    respond(403, ['success' => false, 'error' => 'This enquiry could not be accepted.']);
}

// Basic per-IP rate limiting: max 5 submissions per 10 minutes
$clientIp = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateLimitWindow = 600;
$rateLimitMax = 5;
$rateLimitFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'maya_lead_rl_' . sha1($clientIp) . '.json';
$now = time();
$rateHandle = @fopen($rateLimitFile, 'c+');
if ($rateHandle !== false) {
    if (flock($rateHandle, LOCK_EX)) {
        $rawState = stream_get_contents($rateHandle);
        $timestamps = is_string($rawState) && $rawState !== '' ? json_decode($rawState, true) : [];
        if (!is_array($timestamps)) {
            $timestamps = [];
        }
        $timestamps = array_values(array_filter(
            $timestamps,
            static fn($ts): bool => is_int($ts) && ($now - $ts) < $rateLimitWindow
        ));
        if (count($timestamps) >= $rateLimitMax) {
            flock($rateHandle, LOCK_UN);
            fclose($rateHandle);
            header('Retry-After: ' . $rateLimitWindow);
            respond(429, ['success' => false, 'error' => 'Too many enquiries sent recently. Please wait a few minutes and try again.']);
        }
        $timestamps[] = $now;
        ftruncate($rateHandle, 0);
        rewind($rateHandle);
        fwrite($rateHandle, json_encode($timestamps));
        flock($rateHandle, LOCK_UN);
    }
    fclose($rateHandle);
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') !== 0) {
    respond(415, ['success' => false, 'error' => 'Submit the enquiry using the website form.']);
}

$contentLength = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 20000) {
    respond(413, ['success' => false, 'error' => 'The enquiry is too long.']);
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false || $rawBody === '' || strlen($rawBody) > 20000) {
    respond(400, ['success' => false, 'error' => 'The enquiry could not be read.']);
}

try {
    $request = json_decode($rawBody, true, 16, JSON_THROW_ON_ERROR);
} catch (JsonException $exception) {
    respond(400, ['success' => false, 'error' => 'The enquiry data is invalid.']);
}

if (!is_array($request) || !is_string($request['formType'] ?? null) ||
    !is_array($request['fields'] ?? null)) {
    respond(400, ['success' => false, 'error' => 'The enquiry data is invalid.']);
}

$formTypes = [
    'contact' => ['label' => 'Contact enquiry', 'required' => ['name', 'topic', 'message']],
    'taxi-booking' => ['label' => 'Taxi booking enquiry', 'required' => ['name', 'phone', 'pickup', 'destination', 'travel-date', 'guests']],
    'hotel-booking' => ['label' => 'Hotel booking enquiry', 'required' => ['name', 'phone', 'destination', 'check-in', 'check-out', 'guests', 'rooms']],
    'trip-planner' => ['label' => 'Trip planning enquiry', 'required' => ['name', 'phone', 'destination', 'travellers', 'trip-type']],
    'trek-enquiry' => ['label' => 'Trek or tour enquiry', 'required' => ['name', 'phone', 'trek']],
    'churdhar-trek' => ['label' => 'Churdhar Trek enquiry', 'required' => ['name', 'phone', 'trek']],
];

$formType = $request['formType'];
if (!isset($formTypes[$formType])) {
    respond(400, ['success' => false, 'error' => 'This enquiry form is not recognized.']);
}

$fieldLimits = [
    'message' => 4000,
    'additional-notes' => 2000,
    'notes' => 2000,
    'email' => 254,
    'name' => 120,
    'phone' => 32,
];
$allowedFields = [
    'name', 'email', 'phone', 'topic', 'message', 'destination', 'pickup',
    'travel-date', 'check-in', 'check-out', 'guests', 'rooms', 'travellers',
    'trip-type', 'trek', 'date', 'people', 'city', 'additional-notes',
    'notes', 'website',
];
$labels = [
    'name' => 'Name',
    'email' => 'Email',
    'phone' => 'Phone / WhatsApp',
    'topic' => 'Topic',
    'message' => 'Message',
    'destination' => 'Destination',
    'pickup' => 'Pickup location',
    'travel-date' => 'Travel date',
    'check-in' => 'Check-in',
    'check-out' => 'Check-out',
    'guests' => 'Guests',
    'rooms' => 'Rooms',
    'travellers' => 'Travellers',
    'trip-type' => 'Trip type',
    'trek' => 'Trek / tour',
    'date' => 'Preferred date',
    'people' => 'Travellers',
    'city' => 'Starting city',
    'additional-notes' => 'Additional notes',
    'notes' => 'Additional notes',
];

$fields = [];
foreach ($request['fields'] as $key => $value) {
    if (!is_string($key) || !preg_match('/^[a-z][a-z0-9-]{0,39}$/', $key) ||
        !in_array($key, $allowedFields, true) || !is_string($value)) {
        respond(400, ['success' => false, 'error' => 'One or more enquiry fields are invalid.']);
    }

    $value = trim($value);
    $limit = $fieldLimits[$key] ?? 250;
    if (strlen($value) > $limit) {
        respond(400, ['success' => false, 'error' => 'One or more enquiry fields are too long.']);
    }
    $fields[$key] = str_replace(["\r\n", "\r"], "\n", $value);
}

if (!empty($fields['website'])) {
    respond(400, ['success' => false, 'error' => 'This enquiry could not be accepted.']);
}

foreach ($formTypes[$formType]['required'] as $requiredField) {
    if (empty($fields[$requiredField])) {
        respond(422, ['success' => false, 'error' => 'Please complete all required fields.']);
    }
}

if (isset($fields['phone']) && $fields['phone'] !== '' &&
    !preg_match('/^[0-9+() -]{8,20}$/', $fields['phone'])) {
    respond(422, ['success' => false, 'error' => 'Enter a valid phone number.']);
}

if (isset($fields['email']) && $fields['email'] !== '' &&
    filter_var($fields['email'], FILTER_VALIDATE_EMAIL) === false) {
    respond(422, ['success' => false, 'error' => 'Enter a valid email address.']);
}

$configPath = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'lead-mail-config.php';
if (!is_file($configPath)) {
    error_log('Website lead mail configuration file is missing.');
    respond(503, ['success' => false, 'error' => 'Email configuration is missing.']);
}

$config = require $configPath;
if (!is_array($config) ||
    !isset($config['smtp_host']) || !isset($config['smtp_port']) ||
    !isset($config['smtp_username']) || !isset($config['smtp_password']) ||
    $config['smtp_password'] === 'PASTE_HOSTINGER_MAIL_PASSWORD_HERE') {
    respond(503, ['success' => false, 'error' => 'Email password is not set yet.']);
}

$receivedAt = gmdate('Y-m-d H:i:s') . ' UTC';
$messageLines = [
    'New website lead',
    'Form: ' . $formTypes[$formType]['label'],
    'Received: ' . $receivedAt,
    '',
];
$htmlRows = '';
foreach ($fields as $key => $value) {
    if ($key === 'website' || $value === '') {
        continue;
    }
    $fieldLabel = $labels[$key] ?? ucfirst(str_replace('-', ' ', $key));
    $messageLines[] = $fieldLabel . ':';
    $messageLines[] = $value;
    $messageLines[] = '';
    $htmlRows .= '<tr>'
        . '<td style="padding:8px 12px;border-bottom:1px solid #e6e9e2;font-weight:600;color:#173329;width:160px;vertical-align:top;">'
        . htmlspecialchars($fieldLabel, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
        . '</td>'
        . '<td style="padding:8px 12px;border-bottom:1px solid #e6e9e2;color:#2c3a32;white-space:pre-line;">'
        . htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
        . '</td>'
        . '</tr>';
}

$htmlBody = '<!DOCTYPE html><html><body style="margin:0;padding:20px;background:#f4f5f2;font-family:Arial,Helvetica,sans-serif;color:#173329;">'
    . '<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e6df;border-radius:10px;overflow:hidden;">'
    . '<div style="background:#173329;color:#ffffff;padding:16px 20px;">'
    . '<h2 style="margin:0;font-size:18px;">New Website Lead: ' . htmlspecialchars($formTypes[$formType]['label'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</h2>'
    . '<p style="margin:4px 0 0;font-size:12px;color:#d6dfd9;">Received: ' . htmlspecialchars($receivedAt, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8') . '</p>'
    . '</div>'
    . '<table style="width:100%;border-collapse:collapse;font-size:14px;">' . $htmlRows . '</table>'
    . '</div></body></html>';

$mail = new PHPMailer();
$mail->isSMTP();
$mail->Host = $config['smtp_host'];
$mail->SMTPAuth = true;
$mail->Username = $config['smtp_username'];
$mail->Password = $config['smtp_password'];
$mail->SMTPSecure = $config['smtp_encryption'] === 'ssl'
    ? PHPMailer::ENCRYPTION_SMTPS
    : PHPMailer::ENCRYPTION_STARTTLS;
$mail->Port = (int)$config['smtp_port'];
$mail->Timeout = 15;
$mail->CharSet = PHPMailer::CHARSET_UTF8;
$mail->XMailer = ' ';

$mail->Sender = $config['smtp_username'];

$mail->setFrom($config['smtp_username'], 'Maya Tours');

$mail->addAddress('info@mayatourtravelandtrekkingagency.com');
$mail->addAddress('no-replay@mayatourtravelandtrekkingagency.com');

$leadName = !empty($fields['name']) ? str_replace(["\r", "\n"], ' ', $fields['name']) : 'Website Visitor';
$mail->Subject = 'Maya Tours: New ' . $formTypes[$formType]['label'] . ' - ' . $leadName;
$mail->isHTML(true);
$mail->Body = $htmlBody;
$mail->AltBody = implode("\n", $messageLines);

if (!empty($fields['email'])) {
    $replyName = str_replace(["\r", "\n"], ' ', $fields['name'] ?? '');
    $mail->addReplyTo($fields['email'], $replyName);
}

$mail->addCustomHeader('Message-ID', '<' . uniqid('', true) . '@mayatourtravelandtrekkingagency.com>');
$mail->addCustomHeader('List-Unsubscribe', '<https://mayatourtravelandtrekkingagency.com/contact>, <mailto:unsubscribe@mayatourtravelandtrekkingagency.com>');
$mail->addCustomHeader('List-Unsubscribe-Post', 'List-Unsubscribe=One-Click');
$mail->addCustomHeader('Auto-Submitted', 'auto-generated');
$mail->addCustomHeader('Importance', 'Normal');
$mail->addCustomHeader('X-Priority', '3');
$mail->addCustomHeader('X-MSMail-Priority', 'Normal');
$mail->addCustomHeader('X-Auto-Response-Suppress', 'All');
$mail->addCustomHeader('Precedence', 'bulk');
$mail->addCustomHeader('List-ID', '<leads.mayatourtravelandtrekkingagency.com>');
$mail->addCustomHeader('MIME-Version', '1.0');

if (!$mail->send()) {
    error_log('Website lead email failed: ' . $mail->ErrorInfo);
    respond(502, ['success' => false, 'error' => 'Your enquiry could not be sent. Please try again or contact us directly.']);
}

respond(200, ['success' => true, 'message' => 'Your enquiry has been sent.']);

<?php
header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

if (!empty($_POST['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you. Your enquiry has been received.']);
    exit;
}

$name = trim(strip_tags($_POST['name'] ?? ''));
$phone = trim(strip_tags($_POST['phone'] ?? ''));
$email = trim(strip_tags($_POST['email'] ?? ''));
$product = trim(strip_tags($_POST['product'] ?? ''));
$message = trim(strip_tags($_POST['message'] ?? ''));

if ($name === '' || $phone === '' || ($message === '' && $_POST['product'] === '')) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please complete the required fields.']);
    exit;
}

// Configure cPanel PHP mail, SMTP, or a Formspree endpoint for the receiving address.
$to = 'info@nitramax.in';
$subject = 'Website enquiry' . ($product ? ' - ' . $product : '');
$body = "Name: $name\nPhone: $phone\nEmail: $email\nProduct: $product\n\nRequirement:\n$message";
$headers = 'From: Website Enquiry <no-reply@' . ($_SERVER['SERVER_NAME'] ?? 'localhost') . ">\r\n";
$headers .= 'Reply-To: ' . ($email !== '' ? $email : 'no-reply@' . ($_SERVER['SERVER_NAME'] ?? 'localhost')) . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = mail($to, $subject, $body, $headers);
if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'The enquiry could not be sent. Please call or WhatsApp us.']);
    exit;
}

echo json_encode(['ok' => true, 'message' => 'Thank you. Your enquiry has been received.']);

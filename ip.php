<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://www.artistryworlds.com');

$apiKey = 'lw_ipwho_9e448f98_2a239509d330f3bfd3545187ca33576a';

/*
 * Get visitor IP
 */
$visitorIp = $_SERVER['REMOTE_ADDR'] ?? '';

/*
 * If your hosting/proxy provides the real client IP,
 * check forwarded headers as well.
 */
if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
    $visitorIp = $_SERVER['HTTP_CF_CONNECTING_IP'];
} elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
    $forwardedIps = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
    $visitorIp = trim($forwardedIps[0]);
}

/*
 * Validate IP
 */
if (!filter_var($visitorIp, FILTER_VALIDATE_IP)) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Unable to determine visitor IP',
        'detectedIp' => $visitorIp
    ]);

    exit;
}

/*
 * Call IPWho using the visitor's IP
 */
$url = 'https://api.ipwho.org/ip/' . urlencode($visitorIp) .
       '?apiKey=' . urlencode($apiKey);

$ch = curl_init();

curl_setopt_array($ch, [
    CURLOPT_URL => $url,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_SSL_VERIFYPEER => true,
]);

$response = curl_exec($ch);

if ($response === false) {
    $error = curl_error($ch);

    curl_close($ch);

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'Unable to contact IPWho',
        'error' => $error,
        'visitorIp' => $visitorIp
    ]);

    exit;
}

$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

http_response_code($httpCode);

echo $response;
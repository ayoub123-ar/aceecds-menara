<?php
/**
 * نقطة نهاية اختيارية بلغة PHP 8 لحفظ رسائل نموذج التواصل في قاعدة بيانات MySQL
 * يمكن تفعيلها عند رفع الموقع على استضافة تدعم PHP + MySQL (مثل cPanel).
 * ملاحظة: على GitHub Pages يعمل النموذج تلقائياً عبر Formspree دون الحاجة لهذا الملف.
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed'], JSON_UNESCAPED_UNICODE);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$name = trim($data['name'] ?? '');
$contact = trim($data['contact'] ?? '');
$subject = trim($data['subject'] ?? '');
$message = trim($data['message'] ?? '');

if (mb_strlen($name) < 3 || mb_strlen($contact) < 5 || $subject === '' || mb_strlen($message) < 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'يرجى التحقق من جميع الحقول المطلوبة.'], JSON_UNESCAPED_UNICODE);
    exit;
}

// إعدادات قاعدة البيانات (عدّلها عند الرفع على استضافة PHP)
$dsn = getenv('DB_DSN') ?: 'mysql:host=localhost;dbname=aceecds_menara;charset=utf8mb4';
$dbUser = getenv('DB_USER') ?: 'root';
$dbPass = getenv('DB_PASS') ?: '';

try {
    $pdo = new PDO($dsn, $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $stmt = $pdo->prepare(
        'INSERT INTO contact_messages (full_name, contact_info, subject, message) VALUES (:name, :contact, :subject, :message)'
    );
    $stmt->execute([
        ':name' => $name,
        ':contact' => $contact,
        ':subject' => $subject,
        ':message' => $message,
    ]);
    echo json_encode(['ok' => true, 'message' => 'تم حفظ رسالتك بنجاح!'], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'تعذر الاتصال بقاعدة البيانات حالياً.'], JSON_UNESCAPED_UNICODE);
}

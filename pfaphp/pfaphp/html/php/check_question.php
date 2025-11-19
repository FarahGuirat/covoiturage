<?php
require_once __DIR__ . '/../../includes/db_connect.php';
header('Content-Type: application/json');

try {
    $input = json_decode(file_get_contents("php://input"), true);

    if (!isset($input['email'])) {
        throw new Exception('Email required');
    }

    $email = filter_var(trim($input['email']), FILTER_VALIDATE_EMAIL);

    $stmt = $pdo->prepare("SELECT security_question FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        throw new Exception('Email not found');
    }

    echo json_encode(['success' => true, 'question' => $user['security_question']]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}

<?php
require_once __DIR__ . '/../../includes/db_connect.php';
header('Content-Type: application/json');

try {
    $input = json_decode(file_get_contents("php://input"), true);

    if (!isset($input['email'], $input['answer'])) {
        throw new Exception('Missing required fields');
    }

    $email = filter_var(trim($input['email']), FILTER_VALIDATE_EMAIL);
    $answer = strtolower(trim($input['answer']));

    $stmt = $pdo->prepare("SELECT security_answer FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        throw new Exception('Email not found');
    }

    $isValid = hash_equals(strtolower($user['security_answer']), $answer);

    echo json_encode(['success' => $isValid, 'message' => $isValid ? 'Answer verified' : 'Incorrect answer']);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>

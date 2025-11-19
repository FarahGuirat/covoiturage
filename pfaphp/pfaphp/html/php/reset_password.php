<?php
require_once __DIR__ . '/../../includes/db_connect.php';
header('Content-Type: application/json');

try {
    $input = json_decode(file_get_contents("php://input"), true);

    if (!isset($input['email'], $input['password'])) {
        throw new Exception('Missing required fields');
    }

    $email = filter_var(trim($input['email']), FILTER_VALIDATE_EMAIL);
    if (!$email) {
        throw new Exception('Invalid email format');
    }

    $password = password_hash($input['password'], PASSWORD_DEFAULT);

    $stmt = $pdo->prepare("UPDATE users SET motDePasse = ? WHERE email = ?");
    $success = $stmt->execute([$password, $email]);

    if (!$success) {
        throw new Exception('Failed to update password');
    }

    echo json_encode(['success' => true, 'message' => 'Password updated successfully']);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>



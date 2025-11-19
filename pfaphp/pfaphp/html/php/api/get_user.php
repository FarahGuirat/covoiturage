<?php
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../../includes/db_connect.php';

try {
    if (!isset($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode(['error' => 'Not authenticated']);
        exit;
    }

    $pdo = new PDO(
        "mysql:host={$dbConfig['host']};dbname={$dbConfig['name']};charset={$dbConfig['charset']}",
        $dbConfig['user'],
        $dbConfig['pass'],
        $dbConfig['options']
    );

    $stmt = $pdo->prepare("
        SELECT id, nom as name, email, phone, profile_photo, rating, joined_date 
        FROM users 
        WHERE id = ? AND is_active = 1
    ");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        http_response_code(401);
        echo json_encode(['error' => 'User not found or inactive']);
        exit;
    }

    echo json_encode([
        'success' => true,
        'user' => $user,
        'redirectUrl' => '/pfaphp/html/main.php'
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>

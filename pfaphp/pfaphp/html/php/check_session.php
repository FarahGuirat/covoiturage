<?php
session_start();
header('Content-Type: application/json');

// Validate session (check if user is logged in)
if (empty($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not logged in']);
    exit;
}

// Return session ID
echo json_encode([
    'success' => true,
    'user_id' => $_SESSION['user_id']
]);
?>

<?php
require_once '../../includes/db_connect.php';
require_once '../auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Méthode non autorisée"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['notification_id'])) {
    http_response_code(400);
    echo json_encode(["error" => "Notification ID manquant"]);
    exit;
}

$notification_id = intval($data['notification_id']);

$sql = "UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $notification_id, $user_id_from_token);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Erreur serveur lors de la mise à jour de la notification"]);
}

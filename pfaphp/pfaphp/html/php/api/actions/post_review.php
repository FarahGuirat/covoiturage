<?php
require_once '../../includes/db_connect.php';
require_once '../auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Méthode non autorisée"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['ride_id'], $data['rating'], $data['comment'])) {
    http_response_code(400);
    echo json_encode(["error" => "Champs manquants"]);
    exit;
}

$ride_id = intval($data['ride_id']);
$rating = intval($data['rating']);
$comment = $data['comment'];
$user_id = $user_id_from_token; // Authentifié via JWT

// Ajouter l'avis
$sql = "INSERT INTO reviews (user_id, ride_id, rating, comment) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("iiis", $user_id, $ride_id, $rating, $comment);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "review_id" => $stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Erreur serveur lors de l'ajout de l'avis"]);
}

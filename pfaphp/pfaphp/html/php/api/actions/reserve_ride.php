<?php
require_once '../../includes/db_connect.php';
require_once '../auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Méthode non autorisée"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['ride_id'], $data['num_places'])) {
    http_response_code(400);
    echo json_encode(["error" => "Champs manquants"]);
    exit;
}

$ride_id = intval($data['ride_id']);
$num_places = intval($data['num_places']);
$user_id = $user_id_from_token; // Authentifié via JWT

// Vérifier la disponibilité du trajet
$sql = "SELECT places FROM rides WHERE id = ? AND places >= ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $ride_id, $num_places);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    http_response_code(400);
    echo json_encode(["error" => "Pas assez de places disponibles ou trajet inexistant"]);
    exit;
}

// Réserver les places
$sql = "INSERT INTO reservations (user_id, ride_id, num_places) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("iii", $user_id, $ride_id, $num_places);

if ($stmt->execute()) {
    // Réduire le nombre de places disponibles
    $sql = "UPDATE rides SET places = places - ? WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ii", $num_places, $ride_id);
    $stmt->execute();

    echo json_encode(["success" => true, "reservation_id" => $stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Erreur serveur lors de la réservation"]);
}

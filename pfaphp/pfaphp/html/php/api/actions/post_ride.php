<?php
require_once '../../includes/db_connect.php';
require_once '../auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Méthode non autorisée"]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['depart'], $data['destination'], $data['date'], $data['places'], $data['price'])) {
    http_response_code(400);
    echo json_encode(["error" => "Champs manquants"]);
    exit;
}

$depart = $data['depart'];
$destination = $data['destination'];
$date = $data['date'];
$places = intval($data['places']);
$price = floatval($data['price']);
$user_id = $user_id_from_token; // Authentifié via JWT

$stmt = $conn->prepare("INSERT INTO rides (user_id, depart, destination, date, places, price) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("isssii", $user_id, $depart, $destination, $date, $places, $price);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "ride_id" => $stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Erreur serveur : " . $stmt->error]);
}

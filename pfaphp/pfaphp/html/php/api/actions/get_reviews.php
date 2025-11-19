<?php
require_once '../../includes/db_connect.php';

if (!isset($_GET['ride_id'])) {
    http_response_code(400);
    echo json_encode(["error" => "Ride ID manquant"]);
    exit;
}

$ride_id = intval($_GET['ride_id']);

$sql = "SELECT r.rating, r.comment, u.username 
        FROM reviews r
        JOIN users u ON r.user_id = u.id
        WHERE r.ride_id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $ride_id);
$stmt->execute();
$result = $stmt->get_result();
$reviews = [];

while ($row = $result->fetch_assoc()) {
    $reviews[] = $row;
}

echo json_encode($reviews);

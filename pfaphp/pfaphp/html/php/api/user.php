<?php
header('Content-Type: application/json');

// Simule un utilisateur
$user = [
    "id" => 1,
    "username" => "demo",
    "email" => "demo@example.com"
];

if ($_GET['action'] === 'get_user') {
    echo json_encode($user);
} else {
    http_response_code(400);
    echo json_encode(["error" => "Action non valide"]);
}

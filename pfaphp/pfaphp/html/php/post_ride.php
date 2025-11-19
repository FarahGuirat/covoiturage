<?php
session_start();
require_once __DIR__ . '/../../includes/db_connect.php';

if (!isset($_SESSION['user_id'])) {
    echo "Erreur : Utilisateur non connecté.";
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user_id = $_SESSION['user_id'];
    $start_location = $_POST['from'];
    $end_location = $_POST['to'];
    $ride_date = $_POST['date'];
    $ride_time = $_POST['time'];
    $seats_available = $_POST['seats'];
    $price_per_seat = $_POST['price'];

    $stmt = $conn->prepare("INSERT INTO rides (user_id, start_location, end_location, ride_date, ride_time, seats_available, price_per_seat) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param('issssdi', $user_id, $start_location, $end_location, $ride_date, $ride_time, $seats_available, $price_per_seat);

    if ($stmt->execute()) {
        echo "Trajet publié avec succès !";
    } else {
        echo "Erreur : " . $stmt->error;
    }

    $stmt->close();
    $conn->close();
}
?>

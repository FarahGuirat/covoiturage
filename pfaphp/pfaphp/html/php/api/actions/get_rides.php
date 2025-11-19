<?php
require_once '../../includes/db_connect.php';

$sql = "SELECT r.id, r.depart, r.destination, r.date, r.places, r.price, u.username 
        FROM rides r
        JOIN users u ON r.user_id = u.id
        ORDER BY r.date ASC";

$result = $conn->query($sql);
$rides = [];

if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $rides[] = $row;
    }
}

echo json_encode($rides);

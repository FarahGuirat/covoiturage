<?php
session_start();
require_once __DIR__ . '/../../includes/db_connect.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'User not authenticated']);
    exit;
}

try {
    // Build query with more details
    $query = "
        SELECT r.*, 
            u.nom as driver_name, 
            u.email as driver_email,
            u.profile_photo as driver_photo,
            u.rating as driver_rating,
            (SELECT COUNT(*) FROM reviews WHERE driver_id = u.id) as review_count,
            GROUP_CONCAT(
                JSON_OBJECT(
                    'user', ru.nom,
                    'photo', ru.profile_photo,
                    'rating', rev.rating,
                    'comment', rev.comment
                )
            ) as reviews
        FROM rides r
        JOIN users u ON r.user_id = u.id
        LEFT JOIN reviews rev ON rev.driver_id = u.id
        LEFT JOIN users ru ON rev.user_id = ru.id
        WHERE r.user_id != ? 
        AND r.seats_available > 0
        AND r.ride_date >= CURRENT_DATE
        GROUP BY r.id
        ORDER BY r.ride_date ASC, r.ride_time ASC
    ";

    $stmt = $pdo->prepare($query);
    $stmt->execute([$_SESSION['user_id']]);
    $rides = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Format the reviews JSON
    foreach ($rides as &$ride) {
        $ride['reviews'] = json_decode('[' . $ride['reviews'] . ']', true);
    }

    echo json_encode(['success' => true, 'rides' => $rides]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
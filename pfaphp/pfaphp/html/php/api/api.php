<?php
require_once __DIR__ . '/../../includes/db_connect.php';
require_once __DIR__ . '/auth.php';
header('Content-Type: application/json');

$currentUser = getCurrentUser($pdo);
$action = $_GET['action'] ?? '';

switch ($action) {
    case 'post_ride':
        require 'actions/post_ride.php';
        break;
    case 'reserve_ride':
        require 'actions/reserve_ride.php';
        break;
    case 'get_rides':
        require 'actions/get_rides.php';
        break;
    case 'post_review':
        require 'actions/post_review.php';
        break;
    case 'get_reviews':
        require 'actions/get_reviews.php';
        break;
    case 'get_notifications':
        require 'actions/get_notifications.php';
        break;
    case 'mark_notification_read':
        require 'actions/mark_notification_read.php';
        break;
    default:
        http_response_code(400);
        echo json_encode(['error' => 'Invalid action']);
}
?>
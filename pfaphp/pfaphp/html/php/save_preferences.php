<?php
session_start();
require_once __DIR__ . '/../../includes/db_connect.php';

// Set proper headers
header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

// Verify user is logged in
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Authentication required'
    ]);
    exit;
}

// Validate content type
if ($_SERVER['CONTENT_TYPE'] !== 'application/json') {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid content type'
    ]);
    exit;
}

try {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Invalid JSON input');
    }
    
    if (!isset($input['selectedOptions']) || !is_array($input['selectedOptions'])) {
        throw new Exception('Invalid input format');
    }

    $pdo->beginTransaction();
    $userId = $_SESSION['user_id'];

    // Step 1: Get or create user preferences record
    $stmt = $pdo->prepare("
        INSERT INTO user_ride_preferences (user_id) 
        VALUES (:user_id)
        ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP
    ");
    $stmt->execute([':user_id' => $userId]);
    
    // Get preference ID safely
    $stmt = $pdo->prepare("SELECT id FROM user_ride_preferences WHERE user_id = :user_id");
    $stmt->execute([':user_id' => $userId]);
    $prefId = $stmt->fetchColumn();

    if (!$prefId) {
        throw new Exception('Failed to create preferences record');
    }

    // Step 2: Remove old selections
    $stmt = $pdo->prepare("
        DELETE FROM user_ride_preference_selections 
        WHERE user_ride_preference_id = :pref_id
    ");
    $stmt->execute([':pref_id' => $prefId]);

    // Step 3: Insert new selections with validation
    $validCategories = ['behavior', 'vehicle', 'driver', 'comfort'];
    $stmt = $pdo->prepare("
        INSERT INTO user_ride_preference_selections (user_ride_preference_id, option_id)
        SELECT :pref_id, o.id
        FROM ride_preference_options o
        JOIN ride_preference_categories c ON o.category_id = c.id
        WHERE c.name = :category AND o.name = :option_name
    ");

    foreach ($input['selectedOptions'] as $option) {
        if (!isset($option['category']) || !in_array($option['category'], $validCategories)) {
            continue; // Skip invalid categories
        }
        
        $stmt->execute([
            ':pref_id' => $prefId,
            ':category' => $option['category'],
            ':option_name' => htmlspecialchars($option['option'], ENT_QUOTES, 'UTF-8')
        ]);
    }

    // Step 4: Update user preferences completion status
    $stmt = $pdo->prepare("
        UPDATE users 
        SET has_completed_preferences = 1 
        WHERE id = :user_id
    ");
    $stmt->execute([':user_id' => $userId]);

    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => 'Preferences saved successfully',
        'redirectUrl' => '/pfaphp/html/main.php' // Use absolute web path
    ]);

} catch (Exception $e) {
    // Rollback transaction if started
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Failed to save preferences'
    ]);
    error_log('Preference save error: ' . $e->getMessage()); // Log detailed error
}
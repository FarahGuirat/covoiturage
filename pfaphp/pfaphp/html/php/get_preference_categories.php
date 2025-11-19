<?php
require_once __DIR__ . '/../../includes/db_connect.php';

header('Content-Type: application/json');

// Set appropriate headers for API response
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Cache-Control: post-check=0, pre-check=0", false);
header("Pragma: no-cache");

try {
    // Configure PDO with proper error handling
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES, false);

    // Fetch categories with their options
    $query = "
        SELECT 
            c.id AS category_id, 
            c.name AS category_name,
            c.is_required,
            c.max_selections,
            o.id AS option_id, 
            o.name AS option_name, 
            o.db_column
        FROM ride_preference_categories c
        LEFT JOIN ride_preference_options o ON c.id = o.category_id
        ORDER BY c.id, o.id
    ";

    $stmt = $pdo->query($query);
    $result = $stmt->fetchAll();

    // Organize data into hierarchical structure
    $categories = [];
    foreach ($result as $row) {
        $categoryId = $row['category_id'];
        
        // Initialize category if not exists
        if (!isset($categories[$categoryId])) {
            $categories[$categoryId] = [
                'id' => $categoryId,
                'name' => $row['category_name'],
                'is_required' => (bool)$row['is_required'],
                'max_selections' => (int)$row['max_selections'],
                'options' => []
            ];
        }

        // Add option if exists (LEFT JOIN may have nulls)
        if ($row['option_id']) {
            $categories[$categoryId]['options'][] = [
                'id' => $row['option_id'],
                'name' => $row['option_name'],
                'db_column' => $row['db_column']
            ];
        }
    }

    // Prepare response
    $response = [
        'success' => true,
        'data' => array_values($categories),
        'meta' => [
            'timestamp' => time(),
            'category_count' => count($categories),
            'option_count' => array_reduce($categories, function($carry, $category) {
                return $carry + count($category['options']);
            }, 0)
        ]
    ];

    echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database error',
        'code' => $e->getCode(),
        'message' => 'Failed to retrieve preference options'
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Application error',
        'message' => 'An unexpected error occurred'
    ]);
}
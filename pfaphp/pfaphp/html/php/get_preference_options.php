<?php
require __DIR__ . '/config.php';

// Set headers
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

try {
    // Create PDO connection with proper attributes
    $pdo = new PDO(
        "mysql:host={$config['database']['host']};dbname={$config['database']['name']};charset=utf8mb4",
        $config['database']['user'],
        $config['database']['pass'],
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );

    // Prepare and execute query
    $stmt = $pdo->prepare(
        "SELECT 
            o.id, 
            o.name, 
            o.db_column, 
            o.category_id, 
            c.name AS category_name,
            c.is_required,
            c.max_selections
        FROM ride_preference_options o
        LEFT JOIN ride_preference_categories c ON o.category_id = c.id
        ORDER BY o.category_id, o.id"
    );
    $stmt->execute();
    $result = $stmt->fetchAll();

    // Organize data
    $categories = [];
    foreach ($result as $row) {
        $categoryId = $row['category_id'];
        
        if (!isset($categories[$categoryId])) {
            $categories[$categoryId] = [
                'category_id' => $categoryId,
                'category_name' => $row['category_name'],
                'is_required' => (bool)$row['is_required'],
                'max_selections' => (int)$row['max_selections'],
                'options' => []
            ];
        }

        $categories[$categoryId]['options'][] = [
            'id' => $row['id'],
            'name' => $row['name'],
            'db_column' => $row['db_column']
        ];
    }

    // Prepare response
    $response = [
        'success' => true,
        'data' => array_values($categories),
        'meta' => [
            'generated_at' => date('c'),
            'category_count' => count($categories),
            'option_count' => array_reduce($categories, function($count, $category) {
                return $count + count($category['options']);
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

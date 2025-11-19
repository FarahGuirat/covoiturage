<?php
$dbConfig = [
    'host' => 'localhost',
    'name' => 'teasyride',
    'user' => 'root',
    'pass' => '',
    'charset' => 'utf8mb4',
    'options' => [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]
];

try {
    $pdo = new PDO(
        "mysql:host={$dbConfig['host']};dbname={$dbConfig['name']};charset={$dbConfig['charset']}",
        $dbConfig['user'],
        $dbConfig['pass'],
        $dbConfig['options']
    );
} catch (PDOException $e) {
    error_log("Database Connection Error: " . $e->getMessage());
    throw new PDOException("Connection failed: " . $e->getMessage());
}
?>
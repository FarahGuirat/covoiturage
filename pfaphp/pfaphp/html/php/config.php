<?php
return [
    'database' => [
        'host' => 'localhost',
        'name' => 'teasyride',
        'user' => 'root',          // utilisateur par défaut de XAMPP
        'pass' => '',              // mot de passe vide dans XAMPP
        'charset' => 'utf8mb4',
        'options' => [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    ]
];

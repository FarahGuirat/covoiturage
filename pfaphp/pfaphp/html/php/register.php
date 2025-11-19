<?php
// Start the session to handle session variables
session_start();

// Activation des erreurs PHP
ini_set('display_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/../../includes/db_connect.php';

// Chargement de la configuration
$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    $_SESSION['error_message'] = "Fichier config.php introuvable";
    header("Location: ../error_page.php");
    exit();
}

$config = include($configPath);
$dbConfig = $config['database'] ?? null;

if (!$dbConfig) {
    $_SESSION['error_message'] = "Configuration DB manquante dans config.php";
    header("Location: ../error_page.php");
    exit();
}

try {
    // Connexion PDO avec gestion d'erreur améliorée
    $dsn = "mysql:host={$dbConfig['host']};dbname={$dbConfig['name']};charset={$dbConfig['charset']}";
    $pdo = new PDO($dsn, $dbConfig['user'], $dbConfig['pass'], $dbConfig['options']);
    
    // Test de connexion immédiat
    $pdo->query("SELECT 1")->fetch();
    
} catch (PDOException $e) {
    $_SESSION['error_message'] = "Erreur de connexion à la base de données: {$e->getMessage()}";
    header("Location: error_page.php");
    exit();
}

// Validation des données
$required = ['email', 'nom', 'password', 'role', 'security_question', 'security_answer'];
foreach ($required as $field) {
    if (empty($_POST[$field])) {
        $_SESSION['error_message'] = "Le champ $field est requis";
        header("Location: error_page.php");
        exit();
    }
}

// Sanitize user input
$nom = htmlspecialchars($_POST['nom']);
$email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
$role = htmlspecialchars($_POST['role']);
$security_question = htmlspecialchars($_POST['security_question']);
$security_answer = htmlspecialchars($_POST['security_answer']);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $_SESSION['error_message'] = "Email invalide";
    header("Location: error_page.php");
    exit();
}

// Vérification de l'email existant
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->rowCount() > 0) {
    $_SESSION['error_message'] = "Cet email est déjà utilisé";
    header("Location: error_page.php");
    exit();
}

// Hachage sécurisé du mot de passe
$motDePasse = password_hash($_POST['password'], PASSWORD_BCRYPT, ['cost' => 12]);

if ($motDePasse === false) {
    $_SESSION['error_message'] = "Erreur de hachage du mot de passe";
    header("Location: error_page.php");
    exit();
}

// Insertion de l'utilisateur
try {
    $stmt = $pdo->prepare("INSERT INTO users (nom, email, motDePasse, rôle, security_question, security_answer) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$nom, $email, $motDePasse, $role, $security_question, $security_answer]);
    
    $_SESSION['success_message'] = "Inscription réussie";
    
    // After successful registration, redirect to preferences page or main page
    $stmt = $pdo->prepare("SELECT id, has_completed_preferences FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    $_SESSION['user_id'] = $user['id']; // Store user ID in session

    if (!$user['has_completed_preferences']) {
        header("Location: ../ride_preference.html");
        exit();
    } else {
        header("Location: ../index.html");
        exit();
    }
} catch (PDOException $e) {
    $_SESSION['error_message'] = "Erreur lors de l'inscription: " . $e->getMessage();
    header("Location: error_page.php");
    exit();
}
?>

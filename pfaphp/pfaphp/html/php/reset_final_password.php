<?php
require_once __DIR__ . '/../../includes/db_connect.php';


$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';
$confirm = $_POST['confirm'] ?? '';

if ($password !== $confirm) {
    die("Passwords do not match.");
}

$hashed_password = password_hash($password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("UPDATE users SET motDePasse = ? WHERE email = ?");
$stmt->execute([$hashed_password, $email]);

echo "Password successfully updated.";
?>

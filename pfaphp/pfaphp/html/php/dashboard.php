<?php

session_start();
require_once __DIR__ . '/../../includes/db_connect.php';

if (!isset($_SESSION['user_id'])) {
    header("Location: login.html");
    exit();
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Dashboard - TEasyRide</title>
</head>
<body>
    <h1>Bienvenue sur votre tableau de bord TEasyRide</h1>
    <p>Vous êtes connecté !</p>
    <a href="logout.php">Se déconnecter</a>
</body>
</html>
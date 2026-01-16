<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $nom = htmlspecialchars(trim($_POST["nom"]));
    $prenom = htmlspecialchars(trim($_POST["prenom"]));
    $email = htmlspecialchars(trim($_POST["email"]));
    $password = $_POST["password"];

    if (empty($nom) || empty($prenom) || empty($email) || empty($password)) {
        die("Tous les champs sont obligatoires !");
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Email invalide !");
    }

    if (strlen($password) < 6) {
        die("Mot de passe trop court !");
    }

    // Hash du mot de passe
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // 🔥 Exemple affichage (test)
    echo "<h2>Inscription réussie</h2>";
    echo "Nom : $nom <br>";
    echo "Prénom : $prenom <br>";
    echo "Email : $email <br>";
    echo "Mot de passe hashé : $hashedPassword";
}
?>

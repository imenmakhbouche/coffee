document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // bloque l'envoi du formulaire

    // ici tu peux ajouter une vérification si tu veux

    // REDIRECTION vers la page d'accueil
    window.location.href = "accueil.html";
});

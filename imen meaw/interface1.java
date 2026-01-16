<script>
    document.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();

        const nom = document.querySelector("input[placeholder='Entrer votre nom']").value.trim();
        const prenom = document.querySelector("input[placeholder='Entrer votre prénom']").value.trim();
        const email = document.querySelector("input[type='email']").value.trim();
        const password = document.querySelector("input[type='password']").value.trim();

        if (nom === "" || prenom === "" || email === "" || password === "") {
            alert("Veuillez remplir tous les champs !");
            return;
        }

        if (password.length < 6) {
            alert("Le mot de passe doit contenir au moins 6 caractères");
            return;
        }

        // Envoi vers PHP
        this.submit();
    });
</script>

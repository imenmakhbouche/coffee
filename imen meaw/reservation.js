document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // stop normal form submission

        const date = document.querySelector("input[type='date']").value;
        const time = document.querySelector("input[type='time']").value;
        const animal = document.querySelector("select:nth-of-type(1)").value;
        const server = document.querySelector("select:nth-of-type(2)").value;

        // Basic validation
        if (!date || !time || !animal || !server) {
            alert("⚠️ Please fill in all fields.");
            return;
        }

        // Confirmation message
        alert(
            "✅ Reservation confirmed!\n\n" +
            "Date: " + date + "\n" +
            "Time: " + time + "\n" +
            "Animal: " + animal + "\n" +
            "Service: " + server
        );

        // OPTIONAL: redirect after reservation
        // window.location.href = "accueil.html";

        // OPTIONAL: reset form
        form.reset();
    });

});

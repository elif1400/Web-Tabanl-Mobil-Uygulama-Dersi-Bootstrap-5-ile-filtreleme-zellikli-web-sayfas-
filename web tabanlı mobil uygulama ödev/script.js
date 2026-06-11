document.addEventListener("DOMContentLoaded", function () {

    
    const filterSelect = document.getElementById("filterSelect");
    const speakers = document.querySelectorAll(".speaker-item");

    filterSelect.addEventListener("change", function () {

        const selectedCategory = this.value;

        speakers.forEach(function (speaker) {

            const category = speaker.dataset.category;

            if (selectedCategory === "all" || category === selectedCategory) {
                speaker.style.display = "block";
            } else {
                speaker.style.display = "none";
            }

        });

    });

    
    const form = document.getElementById("register");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");

    let isValid = true;

    [firstName, lastName, email].forEach(input => {

        if (input.value.trim() === "") {
            input.classList.add("is-invalid");
            isValid = false;
        } else {
            input.classList.remove("is-invalid");
            input.classList.add("is-valid");
        }

    });

    if (!isValid) {
        successMessage.innerHTML = "";
        return;
    }

    successMessage.innerHTML = `
        <div class="alert alert-success mt-3 message-center">
            Kaydınız tamamlanmıştır.
        </div>
    `;

});

    
    const ageRange = document.getElementById("range1");
    const ageValue = document.getElementById("ageValue");

    ageRange.addEventListener("input", function () {
        ageValue.textContent = "Yaş: " + this.value;
    });

});

fetch("http://localhost:3000/registrations", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value
    })
});

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(function (item) {
        return item.email.toLowerCase() === email &&
               item.password === password;
    });

    if (!user) {
        errorMessage.textContent = "Email adresa ose fjalëkalimi është gabim.";
        return;
    }

    const loggedInUser = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
    };

    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    window.location.href = "index.html";
});

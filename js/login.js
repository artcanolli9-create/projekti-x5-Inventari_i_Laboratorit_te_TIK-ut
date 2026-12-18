

const demoUsers = [
    {
        id: 1,
        firstName: "Art",
        lastName: "Canolli",
        email: "admin@gglab.com",
        password: "123456",
        role: "Admin"
    },
    {
        id: 2,
        firstName: "Arta",
        lastName: "Krasniqi",
        email: "mesimdhenes@gglab.com",
        password: "123456",
        role: "Mësimdhënës"
    },
    {
        id: 3,
        firstName: "Besnik",
        lastName: "Gashi",
        email: "drejtor@gglab.com",
        password: "123456",
        role: "Drejtor"
    }
];

let users = JSON.parse(localStorage.getItem("users")) || [];

demoUsers.forEach(function (demoUser) {
    const exists = users.some(function (user) {
        return user.email.toLowerCase() === demoUser.email.toLowerCase();
    });

    if (!exists) {
        users.push(demoUser);
    }
});

localStorage.setItem("users", JSON.stringify(users));

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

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

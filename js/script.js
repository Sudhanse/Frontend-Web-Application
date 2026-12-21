const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        document.getElementById("message").textContent =
            "Registration successful!";

        registerForm.reset();
    });
}


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (
            savedUser &&
            savedUser.email === email &&
            savedUser.password === password
        ) {
            sessionStorage.setItem("loggedInUser", savedUser.name);
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("message").textContent =
                "Invalid email or password.";
        }
    });
}


// Dashboard welcome message
const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {
    const username = sessionStorage.getItem("loggedInUser");

    if (!username) {
        window.location.href = "login.html";
    } else {
        welcomeUser.textContent = "Hello, " + username + "!";
    }
}


// Logout
function logout() {
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
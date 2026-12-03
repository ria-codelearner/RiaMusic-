const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // Get registered users
    const users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    // Find matching account
    const user = users.find(function(item) {
        return item.email === email &&
               item.password === password;
    });

    if (user) {

        // Save login session
        localStorage.setItem(
            "loggedInUser",
            JSON.stringify({
                name: user.name,
                email: user.email,
                username: user.username
            })
        );

        alert("Login Successful! Welcome to RiaMusic 🎵");

        window.location.href = "home.html";

    } else {

        alert("Invalid Email or Password. Please Sign Up first.");

    }

});
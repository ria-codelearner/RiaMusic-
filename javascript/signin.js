const signinForm = document.getElementById("signinForm");

signinForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Check password match
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Get existing users
    let users = JSON.parse(
        localStorage.getItem("users") || "[]"
    );

    // Check if email already exists
    const existingUser = users.find(function(user) {
        return user.email.toLowerCase() === email.toLowerCase();
    });

    if (existingUser) {
        alert("This email is already registered. Please Login.");
        return;
    }

    // Check if username already exists
    const existingUsername = users.find(function(user) {
        return user.username.toLowerCase() === username.toLowerCase();
    });

    if (existingUsername) {
        alert("Username already exists. Please choose another.");
        return;
    }

    // Create new user
    const newUser = {
        name: name,
        username: username,
        email: email,
        password: password
    };

    // Save user
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account Created Successfully! 🎵");

    // Go to login page
    window.location.href = "login.html";

});
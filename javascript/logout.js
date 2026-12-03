function logoutUser() {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        // Clear login session
        localStorage.removeItem("loggedInUser");

        // Go back to home page
        window.location.href = "login.html";

    }

}
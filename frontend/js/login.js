const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    localStorage.setItem(
        "demoUser",
        JSON.stringify({
            username,
            password
        })
    );

    window.location.href =
        "dashboard.html";
});
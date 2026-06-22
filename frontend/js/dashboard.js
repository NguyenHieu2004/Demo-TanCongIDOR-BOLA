const user =
    JSON.parse(
        localStorage.getItem("demoUser")
    );

document.getElementById(
    "currentUsername"
).textContent =
    user?.username || "Guest";

document.getElementById(
    "currentRole"
).textContent =
    user?.username === "admin"
        ? "admin"
        : "user";

document
    .getElementById("logoutBtn")
    .addEventListener("click", () => {

        localStorage.removeItem(
            "demoUser"
        );

        location.href =
            "login.html";
    });

document
    .getElementById("btnProfile")
    .addEventListener("click", () => {

        document.getElementById(
            "output"
        ).textContent =
            "GET /api/profile/2";
    });

document
    .getElementById("btnOrders")
    .addEventListener("click", () => {

        document.getElementById(
            "output"
        ).textContent =
            "GET /api/orders/101";
    });

document
    .getElementById("btnFiles")
    .addEventListener("click", () => {

        document.getElementById(
            "output"
        ).textContent =
            "GET /api/files/201";
    });
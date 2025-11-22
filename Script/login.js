console.log("Hello Login");

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        Swal.fire("Error", "Incorrect email or password", "error");
        return;
    }

    localStorage.setItem("loggedInUser", user.name);

    Swal.fire({
        title: "Login Successful!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
    });

    setTimeout(() => {
        window.location.href = "./index.html";
    }, 1500);
}

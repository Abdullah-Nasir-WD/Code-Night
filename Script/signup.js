// --- SIGNUP FUNCTION ---
function signup() {
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        Swal.fire("Error", "Please fill all fields", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
        Swal.fire("Warning", "Email is already registered", "warning");
        return;
    }

    let newUser = { name, email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    Swal.fire({
        title: "Signup Successful!",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
    });

    setTimeout(() => {
        window.location.href = "./login.html";
    }, 1500);
}
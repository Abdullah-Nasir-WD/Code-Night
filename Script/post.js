const currentUser = localStorage.getItem("loggedInUser");
if (!currentUser) window.location.href = "login.html";

function savePost() {
    let text = document.getElementById("postText").value;
    let imgFile = document.getElementById("postImage").files[0];

    if (text.trim() === "" && !imgFile) {
        Swal.fire("Oops!", "Please add text or an image!", "warning");
        return;
    }

    // Convert image to Base64
    if (imgFile) {
        let reader = new FileReader();
        reader.onload = function() {
            saveToLocal(text, reader.result);
        };
        reader.readAsDataURL(imgFile);
    } else {
        saveToLocal(text, null);
    }
}

function saveToLocal(text, imgUrl) {
    let posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.push({
        id: Date.now(),
        user: currentUser,
        text: text,
        image: imgUrl,
        reactions: { like: 0, love: 0, haha: 0, angry: 0 },
        date: new Date().toLocaleString()
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    Swal.fire({
        title: "Posted!",
        text: "Your post has been added.",
        icon: "success",
        confirmButtonText: "Go to Home"
    }).then(() => {
        window.location.href = "index.html";
    });
}

function goBack() {
    window.location.href = "index.html";
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}